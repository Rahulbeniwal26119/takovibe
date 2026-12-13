# TakoVibe

TakoVibe is a public workshop of small, practical web tools built by
[Rahul Beniwal](https://www.linkedin.com/in/rahulbeniwal26119/), with engineering
writing around each one explaining how and why it was built. The tools are the
product; the writing is the build log. Most tools are free and local-first: your
books, sketches and notes stay on your machine unless you choose otherwise.

> **Project status:** Active development, live at [takovibe.com](https://takovibe.com).

## The tools

| Tool | What it does | Page |
| --- | --- | --- |
| **Vellora** | EPUB and PDF reader with folders, highlights, progress memory, typography controls and Kumi, an AI reading assistant beside the text. Works without an account | [`/vellora`](https://takovibe.com/vellora) |
| **Sketch Notes** | Spatial notes with drawing (Excalidraw), PDF import, version history, thumbnails and links back to the source | `/notes` |
| **Flashcards** | Cards made from your notes, reviewed on a spaced-repetition schedule (FSRS) | `/review` |
| **Tasks** | Daily task manager with natural-language capture, checklists, tags, priorities and carry-over | `/tasks` |
| **Playground** | Write, run and share code in Python, JavaScript, Go, Rust and HTML/CSS/JS, and embed it in any article | [`/playground`](https://takovibe.com/playground) |
| **Runo** | Free, self-hostable Postman-style API client: requests run from your server, collections live as files | [`/runo`](https://takovibe.com/runo) |
| **ExtendX** | Product page for [ExtendX](https://github.com/Rahulbeniwal26119/extendx), which turns an Android tablet into a second monitor for Linux | [`/extendx`](https://takovibe.com/extendx) |
| **ResumeVibe** | Resume polishing, hosted separately | [resumevibe.takovibe.com](https://resumevibe.takovibe.com/) |

A PDF redactor for India's DPDP Act is next on the [tools page](https://takovibe.com/tools).

## The writing

[25 long-form articles](https://takovibe.com/blog), written in MDX
([`src/content/blog`](src/content/blog)), on Python internals (descriptors,
decorators, generators, `itertools`), Django (ORM, middleware, Celery), web
security (XSS, CSRF, template and prompt injection), Nginx, low-level design
principles and RAG. Articles are interactive: runnable code, Mermaid and
Excalidraw diagrams, quizzes and polls inline, with search, series, bookmarks,
comments, reading progress and a newsletter around them.

Authors write in a Tiptap rich-text editor and manage posts from an author
dashboard. AI endpoints in [`src/pages/api/ai`](src/pages/api/ai) power the
assistant chat, diagram generation and paper parsing, and a separate endpoint
turns images of maths into LaTeX.

## The effort behind it

- **314 commits** since December 2024: 4 in 2024, 199 in 2025 and 111 so far in 2026.
- **About 57,600 lines** of Astro, TypeScript and React across 237 source files in
  [`src`](src), with 17 test files for the trickier logic: PDF rendering, note
  snapshots, flashcard scheduling and quiz content.
- **31 releases** in the [public changelog](https://takovibe.com/changelog), each with
  what changed and why, often with before/after screenshots. Its source is
  [`src/data/changelog.ts`](src/data/changelog.ts).
- **Shipped and operated by one person**, with contributions from a few others.
  Every push to `master` builds a Docker image and publishes it to GitHub Container
  Registry ([`.github/workflows/publish-image.yml`](.github/workflows/publish-image.yml));
  Jenkins deploys it to the production server, and
  [`/status/healthz`](src/pages/status/healthz.astro) reports health.

The changelog keeps a concrete trail of product decisions, tradeoffs, redesigns and
lessons for other builders:

- [Read the articles](https://takovibe.com/blog)
- [Follow the changelog](https://takovibe.com/changelog)
- [Why TakoVibe exists](https://takovibe.com/why-takovibe)
- [Follow Rahul Beniwal](https://www.linkedin.com/in/rahulbeniwal26119/)

## Related repositories

- [takovibe-k8](https://github.com/Rahulbeniwal26119/takovibe-k8): the Kubernetes migration for TakoVibe.
- [extendx](https://github.com/Rahulbeniwal26119/extendx): the second-screen app behind the ExtendX page.
- The backend API (`backend.takovibe.com`) and the code execution engine behind the
  Playground live in separate private repositories.

## Maintenance kill switch

[`src/config/maintenance.ts`](src/config/maintenance.ts) holds an emergency
switch, `enabled`, which is `false` during normal operation. Setting it to `true`
redirects the homepage and interactive routes to `/maintenance` and returns
`503 Service Unavailable` from API endpoints, while articles, series, profiles,
the changelog, legal pages, and static assets stay reachable.

It is for genuine outages only. While enabled, the homepage is served with
`noindex` and canonicalled to `/maintenance`, which deindexes it, so remove the
paused routes from the sitemap before turning it on and turn it off promptly.

## Local development

```sh
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
```

The frontend uses Astro's hybrid Node output. Set `PUBLIC_API_URL` to point to a
compatible TakoVibe backend; otherwise it defaults to
`https://backend.takovibe.com`.

## Core stack

- Astro 4 with hybrid Node rendering
- React 18 and TypeScript
- Tailwind CSS
- Tiptap and CodeMirror
- Excalidraw and Mermaid
- epub.js and react-pdf
- Auth.js
- ts-fsrs for flashcard scheduling
- OpenAI for the AI features
- Installable as a PWA
- Docker, GitHub Actions and Jenkins for build and deploy

## License and reuse

No open-source license is currently declared. The code remains copyright of its
respective contributors unless a license is added later.
