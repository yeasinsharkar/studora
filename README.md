# STUDORA — Your World. Your Learning. Your Future.

![STUDORA](assets/banner.svg)

**The All-in-One Student Ecosystem** — an academic, AI, research and productivity
platform where students manage their whole academic life from one unified workspace.

Built by **[Yeasin Arafat](https://yeasinsharkar.github.io/yeasin-arafat-portfolio/)**
(Content Creator · Business Strategist · Creative Professional, Jamalpur, Bangladesh).

[![Live Showcase](https://img.shields.io/badge/Live-Showcase-2ee6c8?style=for-the-badge)](https://yeasinsharkar.github.io/studora/)
[![Portfolio](https://img.shields.io/badge/Yeasin_Arafat-Portfolio-111736?style=for-the-badge)](https://yeasinsharkar.github.io/yeasin-arafat-portfolio/)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff6b5e?style=for-the-badge)](LICENSE)

> **Status, honestly:** the full STUDORA application is live as a private Muse Space
> (student accounts, database, all modules below). This repository is its official
> public showcase + documentation. Public production hosting with its own domain is
> on the roadmap — see [docs/ROADMAP.md](docs/ROADMAP.md).

---

## ✨ Live modules

| Module | What it does |
|---|---|
| 🪪 **Digital Student ID Card** | Unique backend-generated Student ID (`STU-YYYY-000001`), own photo upload/crop, **real scannable QR** verification, lost/reissue/revoke, one-time recovery codes |
| 🤖 **AI Tutor + Local AI** | Subject tutoring, step-by-step explanations, MCQ/flashcards; built-in tutor + configurable **Ollama** local models — no paid API required |
| 🎓 **CSE Subjects** | **63 subjects**, semester 1–8 + electives, credits, key topics, progress, one-click LMS enroll |
| 🔬 **Research Center** | Live academic search (Crossref) with real papers/DOIs, saved references, proposal workspace |
| 📝 **Notes & Writing Studio** | Subject notes, assignment drafts, templates, citations, export, version history |
| 📄 **PDF Center** | Upload, viewer, text extraction, merge/split/rotate, image-to-PDF, AI summary/Q&A |
| 🗂️ **Office Studio** | Word (rich editor, TOC, PDF export), Excel (formulas, CSV, charts), PowerPoint (slides, present mode) |
| 💻 **Coding Lab** | Editor + sandboxed JS/HTML execution, projects, exercises |
| 👥 **Collaboration** | Study groups, invite codes, discussion, shared notes, team board, block/report |
| 🎬 **Media Studio** | Script, subtitle (SRT/VTT) and thumbnail studios, content planner, media library |
| 💼 **Career Center** | Resume/CV, cover letter, portfolio builder, skill roadmaps, job tracker, interview practice |
| 🏛️ **University Explorer** | 60 Bangladesh + international universities, bookmark & compare, official links |
| 📚 **LMS** | Courses, lessons, MCQ quizzes, spaced repetition, progress, study streaks |
| 🗓️ **Planner & GPA** | Tasks, deadlines, Pomodoro, GPA/CGPA, goals |
| ⚡ **Automation Center** | Trigger → action rules, templates, approval inbox, execution history |
| ☁️ **Personal Cloud** | Folders, upload, search, sharing, version history, full backup export/restore |

Plus: Bengali + English, dark/light mode, aurora-ink identity
(deep indigo-ink · electric aqua-mint · warm coral · soft violet), owner Admin,
and an honest in-app Roadmap.

## 🧭 Principles

- **Free-first** — no mandatory paid AI API; local AI (Ollama) is a first-class citizen.
- **Real functionality** — no placeholder buttons, no fake success messages.
- **Honest integrations** — Google/YouTube/WordPress need real OAuth credentials;
  STUDORA shows setup guides, never a fake "connected" state.
- **Integrity** — the ID card is platform-issued (never claimed as a university/government
  ID), QR carries only a public-safe verification token, research results are real
  (never invented papers/DOIs), no AI-detector-evasion claims.
- **Private by design** — each student has an isolated workspace; group content is
  members-only, enforced server-side.

## 💻 Run the showcase locally

```bash
git clone https://github.com/yeasinsharkar/studora.git
cd studora
python -m http.server 8000
# open http://localhost:8000 — or just double-click index.html
```

🇧🇩 লোকালভাবে: ZIP ডাউনলোড করে `index.html` ডাবল-ক্লিক করলেই showcase চলবে।

## 📚 Documentation

- [Architecture](docs/ARCHITECTURE.md) — system design, data model, security
- [Roadmap](docs/ROADMAP.md) — what is live, what is next, what needs credentials/hosting

## 🗂 Repository structure

```
studora/
├── index.html        # public showcase site (GitHub Pages)
├── style.css         # aurora-ink design system
├── app.js            # module explorer
├── assets/banner.svg
├── docs/
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
├── run-local.bat/.sh
└── README.md
```

## 📄 License

MIT for the showcase site and documentation in this repository. © 2026 Yeasin Arafat.
