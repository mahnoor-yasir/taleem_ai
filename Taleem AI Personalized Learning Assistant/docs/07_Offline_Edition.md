# Offline Edition (single-file demo)

`offline/index.html` is a self-contained version of TaleemAI. Double-click it and it runs in any modern browser. It needs no internet, no Node.js and no API key.

## What it contains
- A built-in library of 626 question-and-answer items in 66 topic sets across 11 subjects (Biology, Physics, Chemistry, Mathematics, Computer Science, Geography, Pakistan Studies, Islamiat, English, General Knowledge, Study Skills).
- **Ask a question:** matches the student's words against the library and shows the answer. If nothing matches, it shows a fixed message in Roman Urdu and English and lets the student browse topics.
- **Summarize notes:** an extractive summarizer picks the most important sentences from the pasted notes and lists key terms. It does not write new text.
- **Practice MCQs:** builds multiple-choice quizzes from the library (any subject, 5 to 20 questions, with an explanation for every answer) or fill-in-the-blank quizzes from the student's own notes.

## What it is not
It does not use an AI language model. Answers are retrieved from a fixed library written for this prototype, and the page says so on every screen. The full React and Express version in this repository calls an AI language model API for open-ended explanations, summaries and quizzes in English and Roman Urdu.

## How to describe it honestly in the submission
Present the Offline Edition as a demo and fallback that works without connectivity or an API key, and the full version as the AI-powered product. If judges only see the Offline Edition, state clearly that its answers come from a built-in knowledge base and that the live AI integration is in the full version. Do not describe the Offline Edition itself as generative AI.

## Limits
- It only knows what is in the library; other questions get the fallback message.
- English only. Roman Urdu output needs the AI version.
- Matching is keyword-based, so unusual wording may miss an answer that exists.
