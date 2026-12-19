import express from 'express';
import rateLimit from 'express-rate-limit';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRequest } from './validate.js';
import { generate, HttpError } from './ai.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, '..', 'dist');

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '50kb' }));

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    next();
  });

  app.get('/api/health', (req, res) => {
    res.json({ ok: true, mock: process.env.MOCK_AI === 'true', configured: Boolean(process.env.ANTHROPIC_API_KEY) });
  });

  app.use(
    '/api',
    rateLimit({
      windowMs: 60_000,
      limit: Number(process.env.RATE_LIMIT_PER_MIN) || 30,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: 'Too many requests. Please wait a minute and try again.' }
    })
  );

  for (const kind of ['explain', 'summarize', 'quiz']) {
    app.post(`/api/${kind}`, async (req, res) => {
      const checked = validateRequest(kind, req.body);
      if (!checked.ok) return res.status(400).json({ error: checked.error });
      try {
        res.json(await generate(kind, checked.value));
      } catch (err) {
        const status = err instanceof HttpError ? err.status : 500;
        if (status === 500) console.error(err);
        res.status(status).json({ error: err instanceof HttpError ? err.message : 'Something went wrong on the server.' });
      }
    });
  }

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));

  if (fs.existsSync(dist)) {
    app.use(express.static(dist));
    app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
  }

  // Malformed JSON bodies and similar
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request body.' });
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request is too large.' });
    console.error(err);
    res.status(500).json({ error: 'Something went wrong on the server.' });
  });

  return app;
}
