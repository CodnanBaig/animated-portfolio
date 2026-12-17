# Squoosh.AI application preparation

Target: **Full-Stack Software Engineer — AI Product & Browser Automation**.

[Employer posting](https://wellfound.com/jobs/4697974-full-stack-software-engineer-ai-product-browser-automation)

## Tailoring decisions

- Lead with ReproLab: browser instrumentation, error investigation, SQL-backed persistence, privacy boundaries and Playwright test drafts.
- Use Don't Go Broke for React/Next.js, PostgreSQL, authentication, ownership rules, transactional restoration and regression coverage.
- Replace the general resume's dev-clean entry with SignalForge to provide concrete Python/FastAPI and AI-integration evidence. This remains project experience and a simulation.
- Retain Mart Fight's personal origin in school friendships. Friend-inspired fighters and facing off together are future goals, not a completed multiplayer claim.
- Keep Kenmark's existing Frontend Developer title, October 2021 start date and Masai training unchanged. Do not turn personal-project work into employment claims.
- Link project case studies on the Netlify portfolio instead of sending an unauthenticated reader to private source repositories. Hosting a case study is not proof of a live project backend.

The PDF does not claim model training, production browser-agent infrastructure, measured conversion improvements, years of professional Python experience or confidential client achievements.

## Suggested work-sample paragraph

ReproLab is a browser-debugging project I built to turn a vague failure report into inspectable evidence. I implemented explicit browser recording, masked input handling, network/error metadata, ownership-scoped storage and duplicate-upload protection, then added deterministic Playwright test drafts. I added API/security tests and browser checks around the capture-and-investigate workflow. A key boundary is that the replay reconstructs layout rather than recording video, and an exported test still needs application-specific fixtures and assertions. This work reflects how I approach AI-assisted development: use tools to accelerate implementation, review the result, and verify behavior rather than treating generated code as finished.

Review this wording against the exact feature you can demonstrate and explain. Share only source and recordings you are permitted to disclose; do not provide private workspace credentials. No application or email has been submitted.

## Files

- Tailored source: `data/resume.json` at commit `39e6020`. Current `data/resume.json` is the public, general-purpose source.
- `data/resume.general.json`: unchanged previous source.
- `public/Adnan_Baig_Resume.pdf`: current general-purpose download.
- `public/Adnan_Baig_Squoosh_AI_Resume.pdf`: archived application-specific download, preserved unchanged.
- `scripts/build-resume.py`: reproducible generator; one-page overflow guard.
- `scripts/test-resume.py`: offline tests; requires `reportlab` and `pypdf`.

## Publication checks

Run the generator and tests, inspect the rendered page, then confirm Netlify publishes the intended Git commit. Check both PDF URLs and their contents before attaching the application. A deployment status and a local PDF render are distinct from an end-to-end employer application test.
