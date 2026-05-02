# Portfolio V1 Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a minimal, content-driven Next.js portfolio with typed `/content` records, Zod validation, Cloud Run deployment files, and a plain desktop-preview route.

**Architecture:** Initialize a Next.js App Router app, keep route files thin, centralize source-of-truth content in `/content`, validate with Zod in `lib/content`, and expose future fake desktop or 3D metadata through shared display helpers plus a debug-oriented `/desktop-preview` route.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, ESLint, Zod, Vitest for lightweight data-layer TDD, Docker for Cloud Run deployment.

---

## Planned File Structure

- Create: `app/`, `components/`, `content/`, `lib/content/`, `lib/display/`, `public/files/`, `scripts/`
- Create: `docs/superpowers/plans/2026-05-02-portfolio-v1-scaffold.md`
- Modify: `README.md`
- Create: `AGENTS.md`, `Dockerfile`, `.dockerignore`, `.env.example`

### Task 1: Initialize the App Skeleton

**Files:**
- Create: baseline Next.js app files at repo root
- Modify: root config files as needed for strict TypeScript, standalone build, and Cloud Run

- [ ] Initialize a Next.js App Router project in the repo with TypeScript, Tailwind CSS, and ESLint.
- [ ] Configure production readiness for Cloud Run, including `output: "standalone"` and `HOSTNAME`/`PORT` compatibility.
- [ ] Keep route files in `app/` rather than `src/app/`.

### Task 2: Add Test and Validation Harness

**Files:**
- Create: `vitest.config.ts`
- Create: `tests/content/content.test.ts`
- Create: `scripts/validate-content.ts`
- Modify: `package.json`

- [ ] Write failing tests for content loading, featured project selection, project slug lookup, skills grouping, and text search.
- [ ] Run the targeted tests to verify expected failures before implementing the content/query layer.
- [ ] Add `npm run validate:content` to parse all content independently of page rendering.

### Task 3: Define Shared Schemas and Display Metadata

**Files:**
- Create: `lib/display/types.ts`
- Create: `lib/display/helpers.ts`
- Create: `lib/content/schemas.ts`

- [ ] Define Zod schemas and inferred TypeScript types for `DisplayMeta`, layout metadata, and all portfolio entities.
- [ ] Keep display metadata reusable for page, modal, window, external, download, and folder open modes.
- [ ] Add lightweight helpers for sorting and display-node formatting where useful.

### Task 4: Seed Structured Content

**Files:**
- Create: `content/siteConfig.ts`
- Create: `content/profile.ts`
- Create: `content/education.ts`
- Create: `content/experience.ts`
- Create: `content/skills.ts`
- Create: `content/certifications.ts`
- Create: `content/projects.ts`
- Create: `content/resumeAssets.ts`
- Create: `content/awards.ts`
- Create: `content/containers.ts`
- Create: `content/displayNodes.ts`
- Create: `public/files/resume-en.pdf`
- Create: `public/files/resume-zh.pdf`

- [ ] Add real seed content from the approved brief without inventing metrics.
- [ ] Include container and display-node mappings for future desktop and 3D rendering.
- [ ] Add placeholder resume files under `public/files/`.

### Task 5: Implement Loaders, Queries, and Search

**Files:**
- Create: `lib/content/loaders.ts`
- Create: `lib/content/queries.ts`
- Create: `lib/content/index.ts`

- [ ] Parse each content dataset through Zod.
- [ ] Implement all required query functions.
- [ ] Implement a simple `searchContent(query)` over titles, summaries, tags, skills, and certification names.
- [ ] Re-run tests and the validation script until they pass.

### Task 6: Build Minimal Reusable Components

**Files:**
- Create: `components/layout/site-shell.tsx`
- Create: `components/navigation/site-header.tsx`
- Create: `components/sections/hero.tsx`
- Create: `components/cards/project-card.tsx`
- Create: `components/cards/certification-card.tsx`
- Create: `components/sections/skill-group.tsx`
- Create: `components/sections/resume-links.tsx`
- Create: `components/sections/contact-block.tsx`
- Create: `components/sections/desktop-data-debug.tsx`

- [ ] Keep components presentational and content-agnostic.
- [ ] Add useful empty states rather than assuming content always exists.

### Task 7: Implement Routes and Route Metadata

**Files:**
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/projects/page.tsx`
- Create: `app/projects/[slug]/page.tsx`
- Create: `app/certifications/page.tsx`
- Create: `app/about/page.tsx`
- Create: `app/resume/page.tsx`
- Create: `app/contact/page.tsx`
- Create: `app/desktop-preview/page.tsx`
- Create: `app/api/health/route.ts`
- Create: `app/not-found.tsx`

- [ ] Add default metadata based on `siteConfig`.
- [ ] Add route-level metadata for section pages and dynamic project pages.
- [ ] Use `notFound()` for unknown project slugs.
- [ ] Keep `/desktop-preview` plain but data-complete.
- [ ] Keep contact static or `mailto:` based only.

### Task 8: Add Contributor and Deployment Docs

**Files:**
- Create: `AGENTS.md`
- Modify: `README.md`
- Create: `Dockerfile`
- Create: `.dockerignore`
- Create: `.env.example`

- [ ] Document content editing, validation, local development, and Cloud Run deployment.
- [ ] Add custom-domain notes for Cloud Run.
- [ ] Record future-upgrade TODO paths for MDX, fake desktop shell, 3D renderer, CMS, database migration, and contact backend.

### Task 9: Verify End-to-End

**Files:**
- Verify: repository working tree

- [ ] Run lint.
- [ ] Run TypeScript typecheck.
- [ ] Run `npm run validate:content`.
- [ ] Run the test suite.
- [ ] Run a production build.
- [ ] Confirm the health route and project not-found behavior from the built app if practical.

## Execution Note

The user has already approved inline execution after planning, so implementation should proceed in this session after the plan file is written.
