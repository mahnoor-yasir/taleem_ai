# TaleemAI - An AI-Powered Personalized Learning Assistant

**AI for Civic Solutions Hackathon 2026** (CODELOGIX Solutions) | Track: Education | Solo entry
**Participant:** Mahnoor Yasir | **ID:** CLS-HT-2026-06

TaleemAI is a web application that helps students understand difficult topics, revise from their own notes, and practise for exams. A student can read explanations in simple English or Roman Urdu, turn pasted notes into a short revision summary, and take AI-generated multiple-choice quizzes with an explanation for every answer.

## The problem

Many students struggle to understand complex academic concepts, prepare study notes and practise for exams, especially when good learning material is not available in a language they understand easily. In Pakistan, a large share of study material is in English while many students think and talk in Urdu, and the most common way Urdu speakers write on phones is Roman Urdu. TaleemAI meets students in that language and at their level.

## Features

| Feature | What it does |
|---|---|
| Explain | Enter a topic and get a short explanation, key points, a real-life example and self-check questions. |
| Summarize | Paste class notes and get a summary, revision bullets and key terms, drawn only from the notes. |
| Practice MCQs | Generate 3 to 10 questions from a topic or from notes. Check each answer, read the explanation, and see a final review. |
| Language | English or Roman Urdu for every feature. |
| Level | Class 6-8, Matric, Intermediate or University. |
| Responsible AI | Out-of-scope handling, output validation, input limits, rate limiting, visible accuracy notice. See `docs/Responsible_AI.md`. |
| Demo mode | `MOCK_AI=true` runs the full interface with clearly labelled sample data and no API key. |

## Offline Edition (no setup)

Open `offline/index.html` by double-clicking it. It works without internet, Node.js or an API key, using a built-in library of 626 questions and answers. It is a demo and fallback, not generative AI. See `docs/07_Offline_Edition.md`.

## Quick start

Requirements: Node.js 18 or newer.

```bash
npm install
cp .env.example .env        # on Windows: copy .env.example .env
# edit .env and set ANTHROPIC_API_KEY
npm run dev                 # frontend on http://localhost:5173, API on :8787
```

No API key yet? Run the interface with sample data:

```bash
npm run build
npm run demo                # open http://localhost:8787 (works on Windows, macOS and Linux)
```

Production run (single process serves the API and the built frontend):

```bash
npm run build
npm start
```

Run the automated tests (no key or network needed):

```bash
npm test
```

## Configuration

| Variable | Purpose | Default |
|---|---|---|
| `ANTHROPIC_API_KEY` | Key for the AI model API. Stays on the server. | none |
| `ANTHROPIC_MODEL` | Model name used for all requests. | `claude-sonnet-5-5` |
| `PORT` | Server port. | `8787` |
| `MOCK_AI` | `true` returns labelled sample responses. | `false` |
| `RATE_LIMIT_PER_MIN` | Requests per IP per minute on `/api`. | `30` |

## Architecture

```
Browser (React + Vite)
   |  POST /api/explain | /api/summarize | /api/quiz   (JSON)
   v
Express server
   |- validate.js   input limits and types; output schema checks
   |- prompts.js    system prompt, language rules, JSON schemas, injection-safe wrapping
   |- ai.js         calls the AI API, parses JSON, one retry on bad output
   |- mock.js       offline sample responses
   v
AI language model API (Anthropic Messages API)
```

The API key never reaches the browser. All model output is parsed and checked against a schema before it is shown, so the interface never renders unexpected structures.

## Project structure

```
server/   Express API (app.js, ai.js, prompts.js, validate.js, mock.js, index.js)
src/      React app (App.jsx, api.js, components/, styles.css)
tests/    Automated API and validation tests
docs/     Submission documents (see below)
```

## Submission documents

| Guide requirement | File |
|---|---|
| Project title and summary | `docs/01_Project_Summary.md` |
| Problem and impact statement | `docs/02_Problem_and_Impact_Statement.md` |
| Working prototype | This repository; run steps above (live link: see `docs/Submission_Checklist.md`) |
| Source code | This repository |
| README / technical notes | `README.md` and `docs/03_Technical_Notes.md` |
| Demo video or presentation | `docs/04_Demo_Video_Script.md` and `TaleemAI_Presentation.pptx` |
| Team details | `docs/05_Team_Details.md` |
| References and acknowledgements | `docs/06_References_and_Acknowledgements.md` |
| Responsible AI, privacy and safety | `docs/Responsible_AI.md` |
| Testing | `docs/Test_Report.md` |
| Offline demo edition | `offline/index.html`, `docs/07_Offline_Edition.md` |
| Final quality check | `docs/Submission_Checklist.md` |

## Known limitations

- AI explanations can be wrong or incomplete. The interface says so on every screen and tells students to verify with their textbook or teacher.
- Content is not tied to a specific board syllabus (Punjab, Federal, Cambridge and so on).
- Roman Urdu has no standard spelling, so wording can vary between generations.
- No user accounts or saved history in this prototype, which also means no personal data is stored.
- Text only. Images of notes (OCR) and Urdu script are planned, not built.

## Licence

MIT. See `LICENSE`.
