// Input and output validation. Inputs are limited in size and checked for type;
// model output is checked against the schema the UI expects before it is returned.

export const LIMITS = { topic: 200, notes: 6000, minNotes: 40 };
export const LANGUAGES = ['english', 'roman_urdu'];
export const LEVELS = ['Class 6-8', 'Matric (Class 9-10)', 'Intermediate (Class 11-12)', 'University'];
export const DIFFICULTIES = ['easy', 'medium', 'hard'];

const clean = (s) => String(s ?? '').replace(/\u0000/g, '').trim();

export function validateRequest(kind, body = {}) {
  const language = LANGUAGES.includes(body.language) ? body.language : 'english';
  const level = LEVELS.includes(body.level) ? body.level : 'Matric (Class 9-10)';

  if (kind === 'explain') {
    const topic = clean(body.topic);
    if (!topic) return fail('Please enter a topic to explain.');
    if (topic.length > LIMITS.topic) return fail(`Topic must be ${LIMITS.topic} characters or fewer.`);
    return ok({ topic, language, level });
  }

  if (kind === 'summarize') {
    const notes = clean(body.notes);
    if (notes.length < LIMITS.minNotes) return fail(`Please paste at least ${LIMITS.minNotes} characters of notes.`);
    if (notes.length > LIMITS.notes) return fail(`Notes must be ${LIMITS.notes} characters or fewer.`);
    return ok({ notes, language, level });
  }

  if (kind === 'quiz') {
    const topic = clean(body.topic);
    const notes = clean(body.notes);
    if (!topic && !notes) return fail('Enter a topic or paste notes to build a quiz from.');
    if (topic.length > LIMITS.topic) return fail(`Topic must be ${LIMITS.topic} characters or fewer.`);
    if (notes.length > LIMITS.notes) return fail(`Notes must be ${LIMITS.notes} characters or fewer.`);
    const count = Number.parseInt(body.count, 10);
    if (!Number.isInteger(count) || count < 3 || count > 10) return fail('Number of questions must be between 3 and 10.');
    const difficulty = DIFFICULTIES.includes(body.difficulty) ? body.difficulty : 'medium';
    return ok({ topic, notes, count, difficulty, language, level });
  }

  return fail('Unknown request type.');
}

const ok = (value) => ({ ok: true, value });
const fail = (error) => ({ ok: false, error });

const isStr = (v) => typeof v === 'string' && v.trim().length > 0;
const isStrArr = (v, min = 1) => Array.isArray(v) && v.length >= min && v.every(isStr);

// Returns null when valid, or a string describing the problem.
export function validateResult(kind, r) {
  if (!r || typeof r !== 'object') return 'not an object';
  if (r.status === 'out_of_scope') return isStr(r.message) ? null : 'out_of_scope without message';
  if (r.status !== 'ok') return 'missing status';

  if (kind === 'explain') {
    if (!isStr(r.title) || !isStr(r.explanation)) return 'missing title/explanation';
    if (!isStrArr(r.key_points)) return 'missing key_points';
    if (!isStr(r.example)) return 'missing example';
    if (!isStrArr(r.check_yourself)) return 'missing check_yourself';
    return null;
  }
  if (kind === 'summarize') {
    if (!isStr(r.title) || !isStr(r.summary)) return 'missing title/summary';
    if (!isStrArr(r.key_points)) return 'missing key_points';
    if (!Array.isArray(r.key_terms) || !r.key_terms.every((t) => isStr(t?.term) && isStr(t?.meaning))) return 'bad key_terms';
    return null;
  }
  if (kind === 'quiz') {
    if (!Array.isArray(r.questions) || r.questions.length === 0) return 'no questions';
    for (const q of r.questions) {
      if (!isStr(q?.question) || !isStr(q?.explanation)) return 'question missing text/explanation';
      if (!Array.isArray(q.options) || q.options.length !== 4 || !q.options.every(isStr)) return 'question needs exactly 4 options';
      if (!Number.isInteger(q.answer_index) || q.answer_index < 0 || q.answer_index > 3) return 'bad answer_index';
    }
    return null;
  }
  return 'unknown kind';
}
