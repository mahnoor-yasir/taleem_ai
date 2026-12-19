# Technical Notes

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, JavaScript (ES modules), Vite, plain CSS |
| Backend | Node.js 18+, Express 4, express-rate-limit, dotenv |
| AI | Anthropic Messages API, model set by `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`) |
| Tests | Node built-in test runner (`node --test`) |

## Request flow

1. The browser sends JSON to `/api/explain`, `/api/summarize` or `/api/quiz`.
2. `validate.js` checks type, length and allowed values. Unknown language or level falls back to a safe default.
3. `prompts.js` builds a system prompt and a task prompt. Student text is wrapped in `<student_input>` tags and the model is told to treat it as data.
4. `ai.js` calls the model with a 60 second timeout. The response is parsed as JSON.
5. `validate.js` checks the result against the expected schema (for example exactly four options and a valid `answer_index` for each quiz question). If parsing or validation fails, one retry is made.
6. The validated JSON is returned. Otherwise a clear error message is sent and nothing malformed reaches the interface.

## Endpoints

| Method and path | Body | Notes |
|---|---|---|
| GET `/api/health` | none | Reports mock mode and whether a key is configured |
| POST `/api/explain` | `topic` (max 200), `language`, `level` | |
| POST `/api/summarize` | `notes` (40 to 6000 chars), `language`, `level` | |
| POST `/api/quiz` | `topic` and/or `notes`, `count` (3 to 10), `difficulty`, `language`, `level` | Notes take priority over topic |

Responses carry `status: "ok"` or `status: "out_of_scope"` with a `message`.

## AI design choices

- Structured JSON output so the interface renders consistently and can be validated.
- One system prompt shared by all features, with explicit scope, accuracy and injection rules.
- A `caveat` field lets the model flag uncertainty, which the interface shows to the student.
- Roman Urdu instructions: Urdu in English letters, technical terms kept in English, everyday wording.
- Summaries and note-based quizzes are restricted to the supplied text.

## Data used

No dataset is used or stored. Content is generated at request time from the student's input. Sample responses in demo mode are written by the author and are labelled as sample data in the interface.

## Frontend notes

- Keyboard accessible, visible focus styles, labelled form controls, skip link, ARIA live regions for loading and results.
- Quiz answers use real radio inputs and move focus to the next question.
- Layout works down to phone widths.
- Reduced-motion preference respected for the spinner.

## Deployment

Any Node host works. For Render, Railway or similar: build command `npm install && npm run build`, start command `npm start`, and set `ANTHROPIC_API_KEY` as an environment variable. One process serves both the API and the built frontend. Do not deploy a demo that uses `MOCK_AI=true` without making clear it shows sample data.

## Known limitations

- Model answers can be inaccurate. Prompts reduce but do not remove this.
- Not aligned to a specific board syllabus.
- Rate limiting is per IP and held in memory, which is fine for a prototype but not for a multi-instance deployment.
- No accounts, history or analytics.
- Cost per request depends on the model and quiz length.

## Roadmap

Urdu script output, OCR for photographed notes, syllabus-aware prompts (Punjab and Federal boards), teacher review mode, offline-friendly caching, and a pilot with real students.
