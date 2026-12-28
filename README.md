# Syed Tayyab — Honest Portfolio & Build Pipeline

A responsive, dark-glass developer portfolio generated and checked by a deterministic three-stage pipeline:

`BuilderBot → IntegratorBot → QaReporterBot`

The orchestrator coordinates the stages. The bots are local JavaScript modules with explicit role prompts; this repository does **not** claim that three independent hosted AI agents are running. The default pipeline is deterministic, offline-capable, and requires Node.js 18+ with no runtime dependencies.

## Quick start

```bash
npm test       # generate the site and run the automated test suite
npm run build  # run all pipeline stages and create Vercel-ready dist/
npm run qa     # audit the existing generated site without rebuilding it
npm run serve  # preview at http://localhost:4173
```

## Architecture

| Component | Responsibility |
|---|---|
| `bots/builder.mjs` | Supplied profile facts, skills, project allowlist, and concept names. |
| `bots/integrator.mjs` | Generates semantic HTML, responsive CSS, and accessible browser interactions. |
| `bots/qaReporter.mjs` | Audits generated artifacts and produces evidence-based PASS/FAIL checks. |
| `orchestrator/run.mjs` | Runs stages, validates bot envelopes, writes reports, and optionally serves the site. |
| `prompts/` | Human-readable role contracts for each stage. |
| `schemas/botOutput.schema.json` | JSON Schema Draft 2020-12 contract for stage outputs. |
| `tests/` | Node's built-in test suite. |
| `site/` | Generated source website. |
| `dist/` | Vercel build output; generated and ignored by Git. |
| `reports/` | Latest pipeline state and QA evidence. |

## Integrity rules

- Exactly three project destinations are linked: LOOP-AI, Bubble Pop Game, and the existing portfolio URL.
- Eleven concept projects are displayed as unlinked chips.
- Education is explicitly labelled **Intermediate (FA) — INCOMPLETE**.
- No invented skill percentages, client counts, revenue figures, ratings, or performance claims.
- Graphics & Simulation Lab topics are labelled learning/exploration interests, not professional expertise.
- External project availability and certificate status are not represented as verified by the local build.

## Vercel

The root `vercel.json` runs `npm run build` and serves `dist/`. Connect this repository to Vercel with the project root set to the repository root. No API keys or environment variables are required.

## Engineering approach

The implementation uses a plan → build → verify workflow, focused modules, built-in tests, explicit data contracts, and evidence-based QA. It is inspired by disciplined engineering practices; it does not depend on or claim that external agent frameworks, hooks, or plugins are installed.
