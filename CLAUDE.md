# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Logiztik frontend — a React 19 + TypeScript + Vite 8 single-page application. Currently scaffolded from the Vite React-TS template; no routing, state management, or API layer has been added yet.

## Commands

- **Dev server:** `pnpm dev` (Vite HMR on localhost)
- **Build:** `pnpm build` (runs `tsc -b` then `vite build`, output in `dist/`)
- **Lint:** `pnpm lint` (ESLint with typescript-eslint, react-hooks, and react-refresh plugins)
- **Preview production build:** `pnpm preview`

Package manager is **pnpm** (lockfile: `pnpm-lock.yaml`).

## Architecture

- **Entry point:** `index.html` → `src/main.tsx` → `src/App.tsx`
- **TypeScript config:** split into `tsconfig.app.json` (src, strict mode, ES2023 target, `react-jsx`) and `tsconfig.node.json` (config files). Root `tsconfig.json` is a project-references wrapper.
- **ESLint config:** flat config in `eslint.config.js` (ESM). Targets `**/*.{ts,tsx}`, ignores `dist/`.
- **Static assets:** `public/` (favicon, icons SVG) and `src/assets/` (images imported in code).

## TypeScript Conventions

- Strict mode enabled with `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly`, `verbatimModuleSyntax`
- Use `import type` for type-only imports (enforced by `verbatimModuleSyntax`)
- Target ES2023 — modern JS features are available
