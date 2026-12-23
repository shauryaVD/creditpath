# CreditWise Mini — Source Project Context

## Overview

This is the source workspace for CreditWise Mini, branded in the UI as **CreditPath**. It is a local-first full-stack web MVP for Canadian credit card eligibility, spending insights, and transparent card recommendations.

## Stack

- Monorepo: npm workspaces
- Frontend: React + TypeScript + Vite + Tailwind CSS + Recharts + Papa Parse
- Backend: Node.js + Express + TypeScript
- Database: SQLite for the MVP, wrapped behind a small repository layer so PostgreSQL can replace it later
- Tests: Jest + Supertest

## Rules

- This is a website, not a mobile app.
- Keep the product framed as credit card recommendation and spending insights, not a generic finance dashboard.
- Demo auth only for now. Do not add real auth providers, payments, AI integrations, or cloud deployment code yet.
- Never commit secrets or `.env` contents. Use `.env.example` with variable names only.
- Avoid real financial data in examples. Use fake/demo transactions.

## Runbook

- Install: `npm install`
- Start both apps: `npm run dev`
- Server only: `npm run dev:server`
- Client only: `npm run dev:client`
- Tests: `npm test`
- Seed demo data: `npm run seed`

## Current Status

- First local MVP is implemented: local auth, profile, recommendations, manual/CSV transactions, charts, admin metrics, tests, and README.
- Dev server uses a build-then-run backend script instead of a TypeScript watcher because the watcher was unstable in this workspace.
- Added `process-intelligence/` as a synthetic Lean Six Sigma and analytics case study for CreditPath application operations. It includes deterministic Python data generation, SQL, DMAIC documentation, Tableau-ready CSV specs, tests, and an optional protected `/process-intelligence` frontend demo page.
- Presentation polish update (2026-12-23): bundled official issuer card artwork locally for all marketplace matches, added password confirmation and stronger account validation, prevented self-assigned admin roles, replaced predictable demo tokens with random in-memory sessions, and fixed leading-zero behavior in profile money fields. Transactions now have an owner-only Remove action, and the portfolio Admin screen is hidden from the consumer experience. Full Jest/Vite validation remains blocked by the recorded local process stall.
