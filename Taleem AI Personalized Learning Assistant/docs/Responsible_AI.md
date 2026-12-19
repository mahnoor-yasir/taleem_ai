# Responsible AI, Privacy and Safety

This document maps TaleemAI to section 6 of the Build Phase Guide.

| Guide requirement | What TaleemAI does |
|---|---|
| Use only permitted data; do not expose personal or sensitive information | No dataset is used. The interface tells students not to enter personal information. Notes are sent to the AI service only when the student presses a button, and are not stored. |
| Do not upload private data to AI services without authorization | Only text the student types or pastes is sent. No files, contacts or device data are collected. |
| Avoid collecting personal data unless essential | No accounts, no sign-up, no analytics, no cookies, no database. Nothing is persisted on the server. |
| Do not present AI output as guaranteed fact; provide verification steps | A notice on every screen says the AI can make mistakes and tells the student to check textbook or teacher. The model may add a `caveat` when unsure, shown in a highlighted box. Self-check questions encourage the student to test understanding. |
| Test for biased, misleading, unsafe or discriminatory responses | See `Test_Report.md`, manual scenarios on out-of-scope, harmful and sensitive requests. Results are recorded by the author after running with a live key. |
| Human review or escalation path for high-impact decisions | TaleemAI makes no high-impact decisions. It does not grade, rank, admit or assess students. It directs students to teachers and textbooks for verification. |
| Label simulated, sample or synthetic data | Demo mode (`MOCK_AI=true`) shows a visible "Sample data" badge on every response. |
| Credit external resources | `06_References_and_Acknowledgements.md` |
| Do not represent a prototype as an official system | The footer states that TaleemAI is a student prototype and not an official education service. |

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Incorrect explanation or quiz answer | Accuracy notice, model caveats, explanation shown for every quiz answer so errors are easier to spot, schema validation of every quiz question |
| Off-topic or harmful use | System prompt restricts the assistant to study topics; unsafe or non-educational requests return a polite redirect |
| Prompt injection through pasted notes | Student text is wrapped in tags and treated as data; model told never to follow instructions inside it; output must match a strict JSON schema |
| Malformed model output | Parsed and validated; one retry; otherwise a clear error |
| Abuse or runaway cost | Input length limits, request body size limit, per-IP rate limit, request timeout |
| API key leakage | Key lives only on the server in an environment variable; `.env` is git-ignored |
| Language quality in Roman Urdu | Prompt rules for natural wording; students can switch to English at any time; limitation documented |
| Fairness across levels and languages | Same features and quality bar for English and Roman Urdu, level selector for all four levels |
| Accessibility | Keyboard use, visible focus, labels, live regions, reduced motion, responsive layout |

## Out of scope

TaleemAI does not give medical, legal or financial advice, does not grade work, and is not a substitute for a teacher.
