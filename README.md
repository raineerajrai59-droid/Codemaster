# CodeMaster – Learn. Code. Debug. Master.

A full-stack, production-quality interactive programming education and debugging platform for **Java**, **Python**, and **C**.

## Features & Architecture

- **Frontend (`client/`)**: React 18, TypeScript, Tailwind CSS v4, Monaco Editor (`@monaco-editor/react`), Recharts, Lucide React, custom 7-color semantic `SmartCodeViewer` with interactive hover/click keyword inspector, dark navy & light mode themes, responsive sidebar, and `Ctrl+K` global search.
- **Backend API (`server/`)**: Node.js, Express, TypeScript, Zod request validation, Helmet, CORS, tiered rate limiting, `bcryptjs` password hashing, JWT (`httpOnly` cookies + Bearer tokens), optional Google OAuth 2.0, and role-based Admin Panel APIs.
- **PostgreSQL Database (`server/src/db/`)**:
  - Uses external PostgreSQL (`pg.Pool`) when `DATABASE_URL` is configured, or automatically runs persistent embedded PostgreSQL (`@electric-sql/pglite`) stored at `server/data/codemaster-pg` for zero-config local execution.
  - Seeded out-of-the-box with **3 full courses**, **97 complete 14-step lessons** (Java 33, Python 31, C 33), **18 test-verified debugging labs**, **13 coding challenges** across all 13 algorithm/data structure categories, **110+ quiz questions** (MCQ, output prediction, find-the-error, fill-in-the-blank), **achievement badges**, and **weekly challenges**.
- **Sandboxed Code Execution (`sandbox-runner/` & Judge0)**:
  - Untrusted code is **never** executed inside the Express API server.
  - Supports **Judge0 CE API** when `JUDGE0_API_URL` is configured, or delegates over authenticated HTTP to the decoupled **`codemaster-sandbox-runner`** service (`sandbox-runner/`) running in ephemeral directories with safety guardrails, isolated environment variables, output caps, and strict CPU timeouts (with hardened non-root Docker config in `docker-compose.yml`).
- **AI Programming Tutor**:
  - Proxies Gemini (`GEMINI_API_KEY`) or OpenAI-compatible (`OPENAI_API_KEY`) requests securely on the backend—never exposing keys to the browser—and includes an intelligent local pedagogical code analyzer fallback when API keys are omitted.

---

## Prerequisites

- **Node.js** 20+ (tested on Node v24.13.1) & npm
- **Python 3**, **JDK (`javac`/`java`)**, and **GCC (`gcc`)** on `PATH` for local `sandbox-runner` execution (or Docker / Judge0 CE).

---

## Quick Start (Local Development)

1. **Configure environment** (optional—zero-config embedded PostgreSQL and local sandbox defaults work immediately):
   ```bash
   cp .env.example .env
   ```

2. **Install dependencies** (already installed if bootstrapped via workspace):
   ```bash
   npm run install:all
   ```

3. **Run all 3 services concurrently** (Sandbox Runner `:4001`, API Server `:4000`, React Vite Client `:5173`):
   ```bash
   npm run dev
   ```

4. Open **http://localhost:5173** in your browser.

---

## Production Docker Setup (PostgreSQL 16 + Hardened Sandbox + Server)

```bash
docker compose up --build -d
```

To use an external **Judge0 CE** instance instead of the included `sandbox-runner`, set `JUDGE0_API_URL` (and optional `JUDGE0_API_KEY` / `JUDGE0_API_HOST`) in `.env`.

---

## Seeded Demo Accounts

| Role    | Email                   | Password      |
|---------|-------------------------|---------------|
| Student | `student@codemaster.dev`| `Student@123` |
| Admin   | `admin@codemaster.dev`  | `Admin@123`   |

Quick-login demo buttons are also available on `/login`.

---

## Build & Automated Test Verification

```bash
# Build all packages (sandbox-runner, server, client)
npm run build

# Run end-to-end backend API, PostgreSQL persistence, auth, RBAC, and live sandbox execution tests
npm test
```

---

## Folder Structure

```text
├── sandbox-runner/          # Decoupled sandboxed Java / Python / C execution service
├── server/                  # Express + TypeScript API, PostgreSQL schema, 97-lesson curriculum seed
│   └── src/
│       ├── config/          # Environment loader
│       ├── data/            # Curriculum lessons, keywords, debugging, challenges, quizzes, badges
│       ├── db/              # PostgreSQL adapter (pg / PGlite), schema.sql, seed.ts
│       ├── middleware/      # JWT auth, admin guard, Zod validation, rate limiters
│       ├── routes/          # Modular REST API routes
│       ├── services/        # Execution bridge, AI tutor, gamification, auth helpers
│       └── tests/           # End-to-end integration tests
├── client/                  # React + TypeScript + Tailwind + Monaco Editor + Recharts
│   └── src/
│       ├── components/      # SmartCodeViewer, MonacoRunner, AppShell, CertificateModal, UI kit
│       ├── context/         # ThemeContext, AuthContext, ToastContext
│       ├── lib/             # API client, 7-color semantic syntax tokenizer
│       └── pages/           # Landing, Auth, Dashboard, Courses, Lesson, Playground, Debugging, Challenges, Quizzes, Tutor, Leaderboard, Profile, Admin
└── docker-compose.yml       # PostgreSQL 16 + hardened non-root Sandbox + API container orchestration
```
