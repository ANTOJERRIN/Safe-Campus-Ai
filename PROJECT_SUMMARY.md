# Safe-Campus-Ai: project understanding

This document describes the repository at [`027abcfb541b`](https://github.com/ANTOJERRIN/Safe-Campus-Ai/tree/027abcfb541bb29187bdd5db33e67c335c85f83a). It is a source review inspired by the evidence-first approach in [REA](https://github.com/ANTOJERRIN/Reverse-engineer); the REA tool was not run. It describes the code inspected, not a live deployment or a complete audit.

## Problem and purpose

Help students assess suspicious messages and learn digital safety.

## Stack and responsibilities

- **Frontend:** React, TypeScript and Vite web interface.
- **Backend:** Express/TypeScript analyzer uses deterministic rules and optional server-side Gemini; an isolated Flask migration is incomplete.
- **Data and database:** Optional Supabase PostgreSQL and Auth for account and cloud history; browser storage also appears in the source.

## Main workflow

User enters SMS, email or internship details → Express analyzer returns risk indicators and guidance using rules or optional Gemini → user may take quizzes and configure cloud history.

## Limits and open questions

Assessments are educational and uncertain. The Flask README says it is not a drop-in replacement; live Gemini, cloud configuration and hosting were not checked.

Further investigation should trace additional paths and run relevant checks before treating this overview as exhaustive or relying on deployment behavior.

## Evidence inspected

- [`server.ts`](https://github.com/ANTOJERRIN/Safe-Campus-Ai/blob/027abcfb541bb29187bdd5db33e67c335c85f83a/server.ts)
- [`server/analyzer.ts`](https://github.com/ANTOJERRIN/Safe-Campus-Ai/blob/027abcfb541bb29187bdd5db33e67c335c85f83a/server/analyzer.ts)
- [`backend/README.md`](https://github.com/ANTOJERRIN/Safe-Campus-Ai/blob/027abcfb541bb29187bdd5db33e67c335c85f83a/backend/README.md)
- [`README.md`](https://github.com/ANTOJERRIN/Safe-Campus-Ai/blob/027abcfb541bb29187bdd5db33e67c335c85f83a/README.md)
