import { buildPrompt } from './prompts.js';
import { validateResult } from './validate.js';
import { mockResult } from './mock.js';

const API_URL = 'https://api.anthropic.com/v1/messages';
const TIMEOUT_MS = 60_000;

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Models sometimes wrap JSON in fences or add a sentence around it.
export function extractJson(text) {
  const stripped = String(text).replace(/```json|```/gi, '').trim();
  const start = stripped.indexOf('{');
  const end = stripped.lastIndexOf('}');
  if (start === -1 || end <= start) throw new Error('no JSON object found');
  return JSON.parse(stripped.slice(start, end + 1));
}

async function callModel({ system, user }, maxTokens) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'content-type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
        max_tokens: maxTokens,
        system,
        messages: [{ role: 'user', content: user }]
      })
    });
    if (res.status === 401) throw new HttpError(503, 'The AI service rejected the server API key.');
    if (res.status === 429) throw new HttpError(503, 'The AI service is busy. Please try again in a moment.');
    if (!res.ok) throw new HttpError(502, 'The AI service returned an error. Please try again.');
    const data = await res.json();
    return (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n');
  } catch (err) {
    if (err instanceof HttpError) throw err;
    if (err.name === 'AbortError') throw new HttpError(504, 'The AI service took too long. Please try again.');
    throw new HttpError(502, 'Could not reach the AI service.');
  } finally {
    clearTimeout(timer);
  }
}

export async function generate(kind, value) {
  if (process.env.MOCK_AI === 'true') return mockResult(kind, value);
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new HttpError(503, 'Server is not configured with an API key. Set ANTHROPIC_API_KEY or run with MOCK_AI=true.');
  }

  const prompt = buildPrompt(kind, value);
  const maxTokens = kind === 'quiz' ? 3500 : 2000;

  // One retry if the model returns malformed or off-schema JSON.
  for (let attempt = 0; attempt < 2; attempt++) {
    const text = await callModel(prompt, maxTokens);
    try {
      const parsed = extractJson(text);
      const problem = validateResult(kind, parsed);
      if (!problem) return parsed;
      console.warn(`[ai] attempt ${attempt + 1} rejected: ${problem}`);
    } catch (e) {
      console.warn(`[ai] attempt ${attempt + 1} unparseable: ${e.message}`);
    }
  }
  throw new HttpError(502, 'The AI returned an unusable answer. Please try again or rephrase.');
}
