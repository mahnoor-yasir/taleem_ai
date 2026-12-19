# Submission Checklist

Official deadline, form link and presentation schedule are announced on https://aiforcivicsolutions.tech/ and by email. The submission portal opens on 19 December 2026. Build phase ends 20 December 2026. Confirm the exact cut-off time on the official site.

## Package contents (guide section 8)

| Item | Status | Where |
|---|---|---|
| Project title and summary | Ready | `docs/01_Project_Summary.md` |
| Problem and impact statement | Ready; add one or two verified statistics | `docs/02_Problem_and_Impact_Statement.md` |
| Working prototype | Run locally now; add live demo URL after deploying | `README.md` (Quick start) |
| Source code | Ready; push to a public GitHub repository | whole folder |
| README / technical notes | Ready | `README.md`, `docs/03_Technical_Notes.md` |
| Demo video or presentation | Presentation ready; record the video using the script | `TaleemAI_Presentation.pptx`, `docs/04_Demo_Video_Script.md` |
| Team details | Ready; add contact email | `docs/05_Team_Details.md` |
| References and acknowledgements | Ready | `docs/06_References_and_Acknowledgements.md` |

## Things only you can do

1. Create a GitHub repository, push this folder (the `.gitignore` already excludes `.env` and `node_modules`).
2. Add your API key to `.env`, run `npm run dev`, and complete the live scenarios in `docs/Test_Report.md`.
3. Deploy (for example Render): build `npm install && npm run build`, start `npm start`, add `ANTHROPIC_API_KEY` in the host's environment settings. Put the URL in the README and the form.
4. Add verified statistics with sources to the problem statement.
5. Record the demo video and upload it.
6. Add your contact email to the team details.
7. Submit through the official form before the cut-off.

## Final quality check (guide section 9)

- [ ] Civic problem and intended users are clearly explained
- [ ] Prototype demonstrates the main use case from start to finish
- [ ] AI feature has a clear purpose and was tested with realistic inputs (complete the live scenarios)
- [ ] No private or unauthorized data exposed; `.env` is not in the repository
- [ ] Known limitations and risks documented
- [ ] Repository is organized and public
- [ ] Demo link works and the presentation is understandable alone
- [ ] Team members and external resources acknowledged
- [ ] Submitted through the official channel before the deadline
