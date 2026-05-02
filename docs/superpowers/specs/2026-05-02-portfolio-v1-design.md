# Portfolio V1 Design Spec

## Goal

Build the first working version of Paven Gopala Krishnan's personal marketing portfolio as a content-driven Next.js application that prioritizes structured content architecture, type safety, and Cloud Run deployment readiness over final visual design.

## Scope

This spec covers a single deployable web application with:

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- file-based content in `/content`
- Zod validation
- minimal presentational UI
- Cloud Run container deployment support

This spec does not include:

- external database
- authentication
- admin panel or CMS
- backend contact submission handling
- fake desktop shell implementation
- 3D scene implementation
- MDX longform content support

## Product Intent

The site should work now as a clean, minimal portfolio while preserving enough structured content and display metadata to support a later frontend replacement such as:

- a fake Windows desktop with folders and windows
- a draggable workspace UI
- a 3D interactive scene
- modal-driven or window-driven project views

The content model is the long-term asset. The V1 interface is only a thin proof that the content system works.

## Core Principles

1. Keep all portfolio facts in `/content`, not in visual components.
2. Validate content with Zod before it is consumed by routes.
3. Keep the data layer separate from route rendering.
4. Preserve `DisplayMeta` and container relationships even if V1 does not fully use them visually.
5. Avoid fake metrics, fake credentials, or invented outcomes.
6. Keep the API surface minimal for V1.
7. Optimize for future frontend replacement without changing content records.

## User-Facing Routes

### `/`

Purpose:
Provide a concise introduction with enough information for a recruiter to understand the profile, featured work, certifications, skill areas, resume access, and contact path.

Content:

- hero
- short about
- featured projects
- featured certifications
- skills preview
- resume links
- contact CTA

### `/projects`

Purpose:
List all projects from structured content.

Content:

- project cards for every project
- simple filter or tag display if practical
- empty state if no projects exist

### `/projects/[slug]`

Purpose:
Display a structured project detail page.

Behavior:

- load by slug through a query function
- if the slug does not resolve, call `notFound()`
- never allow a missing project to crash the route

Content:

- title
- summary
- status
- role
- problem
- tools
- skills demonstrated
- process steps
- outcomes
- reflections
- links
- media placeholders if present

### `/certifications`

Purpose:
Show completed, in-progress, and planned certifications.

Content:

- grouped or sectioned certification list
- verification links when available
- empty state if a section has no items

### `/about`

Purpose:
Provide structured profile and background information.

Content:

- profile summary
- education
- experience
- grouped skills
- languages
- National Service entry

### `/resume`

Purpose:
Provide download links and a short summary.

Content:

- English resume placeholder download
- Chinese resume placeholder download
- brief resume summary

### `/contact`

Purpose:
Provide clear contact methods without backend complexity.

Content:

- email
- LinkedIn
- portfolio or social links if present
- placeholder contact form component or mailto-based CTA

### `/desktop-preview`

Purpose:
Render the content graph in a plain but data-complete format for future fake desktop or 3D frontends.

Content:

- containers
- item membership
- `openMode`
- `route`
- `icon`
- desktop coordinates and window metadata
- scene3d coordinates and transforms

This route is intentionally utilitarian and should favor completeness over styling.

### `/api/health`

Purpose:
Minimal operational health endpoint for Cloud Run and manual checks.

Response:

- `status`
- `service`
- timestamp

No other API routes are needed in V1.

## Route Metadata

The app should include basic SEO metadata with no overengineering.

### Site-Wide Default Metadata

Source:
`siteConfig`

Fields:

- site name
- title template or default title
- description
- open graph basics if practical

### Per-Route Metadata

- Home: use default site metadata
- Projects list: simple projects page title and description
- Project detail: derive title and description from the project record
- Certifications: simple section metadata
- About: simple section metadata
- Resume: simple section metadata
- Contact: simple section metadata
- Desktop preview: may be excluded from nav prominence but can still have a plain metadata title

If project metadata cannot be resolved because the slug is missing, the route should fall back to `notFound()`.

## Information Architecture

### Repository Layout

```text
app/                     Route files only
components/              Minimal presentational components
content/                 Source-of-truth content records
lib/content/             Schemas, validation, loaders, queries, search
lib/display/             Display helpers and future UI mapping support
public/files/            Resume placeholders and future downloadable files
docs/superpowers/specs/  Design docs
```

### Route Layer

Routes should remain thin. They may:

- call query functions
- compose presentational components
- declare metadata
- render empty states or `notFound()`

Routes should not:

- embed portfolio content inline
- contain schema logic
- query raw content files directly when a query helper exists

### Component Layer

Components should remain presentational and reusable.

Required components:

- layout shell
- header or nav
- hero
- project card
- certification card
- skill group
- resume links
- contact block
- desktop data debug or display node list

Components should accept typed props and avoid business logic beyond light formatting.

### Content Layer

The `/content` directory is the source of truth.

Recommended files:

- `profile.ts`
- `siteConfig.ts`
- `education.ts`
- `experience.ts`
- `skills.ts`
- `certifications.ts`
- `projects.ts`
- `resumeAssets.ts`
- `awards.ts`
- `containers.ts`
- `displayNodes.ts`

Each file exports structured records only.

### Data Access Layer

The data access layer provides a stable interface to the rest of the app.

Required functions:

- `getSiteConfig()`
- `getProfile()`
- `getProjects()`
- `getFeaturedProjects()`
- `getProjectBySlug(slug)`
- `getCertifications()`
- `getFeaturedCertifications()`
- `getSkillsByCategory()`
- `getExperience()`
- `getEducation()`
- `getResumeAssets()`
- `getContainers()`
- `getDisplayNodes()`
- `searchContent(query)`

Routes and components should consume this interface rather than importing raw content files directly.

## Data Models

All major entities must include stable identifiers and future display metadata where relevant.

### Shared Display Types

Create a shared `DisplayMeta` type and Zod schema with fields such as:

- `icon`
- `thumbnail`
- `accentColor`
- `folder`
- `openMode`
- `route`
- `externalUrl`
- `desktop`
- `scene3d`

Supporting types should include:

- open mode union
- desktop position and window state
- scene3d transform

### Entity Requirements

Required schema families:

1. SiteConfig
2. Profile
3. Education
4. Experience
5. Project
6. Certification
7. Skill
8. ResumeAsset
9. AwardActivity
10. ContentContainer
11. DisplayNode

Every major content item should include fields for:

- `id`
- `title` or `name`
- `slug` where relevant
- `summary`
- `description`
- `tags`
- `category`
- `status`
- `featured`
- `sortOrder`
- `createdAt` and `updatedAt` where useful
- `display`

The exact entity shape should follow the approved requirements from the user brief.

## Seed Content

The scaffold should include real seed content for:

- Paven Gopala Krishnan profile
- Temasek Polytechnic diploma in marketing
- GCH Retail Sdn Bhd role
- Singapore Armed Forces National Service entry
- Google Analytics certification
- planned and in-progress certifications
- major dashboard projects
- planned sample projects
- grouped skills
- language skills
- resume placeholders
- desktop-style containers
- display nodes mapping content into those containers

Descriptions should be output-based when metrics are unknown.

## Validation Strategy

Validation should happen independently of page rendering.

### Runtime Content Validation

- every content dataset is parsed with Zod
- malformed records fail fast with a useful error
- query functions return validated data only

### Validation Command

Add a script such as:

- `npm run validate:content`

This command should validate all content records without requiring a page request. It may run a TypeScript or Node entrypoint that imports and parses all datasets.

This script exists to catch bad content edits early and supports future content-heavy iterations.

## Search Behavior

`searchContent(query)` should provide a minimal cross-entity text search over useful fields such as:

- titles
- names
- summaries
- tags
- skills

The function can return a simple normalized result shape suitable for later UI exploration. It does not need ranking sophistication in V1.

## Error Handling And Empty States

The app should fail safely.

Requirements:

- use `notFound()` for unknown project slugs
- empty states for sections with no projects or certifications
- avoid throwing uncaught errors from rendering because a list is empty
- reserve hard failures for invalid content structure, not missing optional display fields

## Deployment Architecture

### Cloud Run Readiness

The app should be scaffolded for Google Cloud Run deployment from the start.

Requirements:

- Dockerfile at repo root
- `.dockerignore`
- `PORT` compatibility
- production build script
- start script suitable for container runtime
- standalone production build if practical
- health endpoint

### Container Expectations

The runtime container should:

- listen on `0.0.0.0`
- respect the `PORT` environment variable
- serve the built Next.js app without needing a database
- include static resume files and public assets

### Documentation

The README should include:

- local setup
- development commands
- content structure overview
- content editing instructions
- Cloud Run deployment steps
- custom domain mapping notes
- environment variable notes

## Future Upgrade Notes

Add clear TODO notes or documented extension points for:

- MDX longform project narratives
- real contact form backend
- admin or CMS
- database or Supabase
- fake desktop shell
- 3D scene renderer

These notes should not add implementation complexity now. They should only make the upgrade path explicit.

## Testing And Verification

Before the work is considered complete, verify:

- lint passes
- typecheck passes
- content validation script passes
- the major routes render
- project not-found behavior works
- the health endpoint returns a valid JSON payload

## Recommended Implementation Approach

Use structured TypeScript content files in `/content` with Zod-validated loaders.

Why this approach:

- best fit for structured portfolio data
- strongest alignment with Next.js plus TypeScript
- easiest path to future fake desktop and 3D renderers
- simplest V1 without MDX complexity

## Non-Goals For V1

- polished final visual identity
- animation-heavy interactions
- recruiter analytics tracking
- CMS editing experience
- API-driven data persistence
- advanced search UI
- project gallery media system

## Acceptance Criteria

The V1 is successful when:

1. the site runs as a Next.js App Router app locally
2. all major content lives in `/content`
3. content is validated via Zod
4. routes consume a clean query layer
5. project pages are generated from structured content
6. missing project slugs render a proper not-found page
7. a plain desktop preview route exposes display metadata clearly
8. the app is container-ready for Cloud Run
9. the README and AGENTS.md guide future contributors
10. the frontend remains intentionally minimal while the content architecture is robust
