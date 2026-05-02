# Marketing Portfolio

Content-driven personal portfolio scaffold for Paven Gopala Krishnan, built with Next.js App Router, TypeScript, Tailwind CSS, Zod validation, and Cloud Run deployment readiness.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Zod
- ESLint
- Vitest for lightweight content-layer checks
- File-based content in `/content`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open `http://localhost:3000`

## Scripts

- `npm run dev` starts local development.
- `npm run build` creates the production build.
- `npm run start` runs the production server with `HOSTNAME` and `PORT` support.
- `npm run lint` runs ESLint.
- `npm run typecheck` runs `tsc --noEmit`.
- `npm test` runs the Vitest suite.
- `npm run validate:content` validates all content records through Zod without rendering any pages.

## File Tree

```text
app/                    Route files only
components/             Minimal presentational UI
content/                Source-of-truth portfolio data
lib/content/            Schemas, loaders, queries, metadata helpers, search
lib/display/            Shared display metadata and future UI helpers
public/files/           Resume placeholders
scripts/                Runtime and validation helpers
docs/superpowers/       Design and implementation planning docs
```

## Content Structure

The portfolio is content-first. Most site changes should happen in `/content`, not in route files.

- `content/siteConfig.ts` controls nav, basic SEO, and contact placeholders.
- `content/profile.ts` controls hero and about summary content.
- `content/projects.ts` controls project cards and project detail pages.
- `content/certifications.ts` controls certification lists.
- `content/skills.ts` controls grouped skills.
- `content/containers.ts` and `content/displayNodes.ts` preserve future desktop or 3D metadata.

All content is validated through Zod in `lib/content/schemas.ts` and `lib/content/loaders.ts`.

## How To Add A Project

1. Add a new object to `content/projects.ts`.
2. Include at least:
   - `id`
   - `title`
   - `slug`
   - `summary`
   - `description`
   - `status`
   - `featured`
   - `sortOrder`
   - `tags`
   - `display`
3. If the project should appear in the future desktop graph, add references in:
   - `content/containers.ts`
   - `content/displayNodes.ts`
4. Run:

```bash
npm run validate:content
npm run typecheck
```

## How To Add A Certification

1. Add a new object to `content/certifications.ts`.
2. Include status, issuer, summary, skills, tags, and `display` metadata.
3. If needed, add it to the certifications container in `content/containers.ts`.
4. Run:

```bash
npm run validate:content
npm run typecheck
```

## How To Replace Resume Files

- Replace `public/files/resume-en.pdf` with the final English resume.
- Replace `public/files/resume-zh.pdf` with the final Chinese resume.
- If the filename changes, update `content/resumeAssets.ts`.

## Search

`searchContent(query)` lives in `lib/content/queries.ts`.

V1 search is intentionally simple. It searches:

- project titles and summaries
- certification titles and summaries
- tags
- skills

## Future Desktop / 3D Support

V1 already includes:

- `DisplayMeta`
- desktop position metadata
- scene3d metadata
- content containers
- display nodes
- `getResolvedDisplayGraph()`
- `/desktop-preview` debug route

This means a later fake desktop shell, draggable window system, modal UI, or 3D scene can reuse the same content graph without changing the portfolio records themselves.

### Open Mode Strategy

- top-level containers use `folder`
- projects use `window` and keep their canonical `/projects/[slug]` route
- certifications use `modal` and resolve back to `/certifications`
- resume assets use `download` and point to the file asset path
- profile, education, experience, and skills use `window` and resolve back to `/about`

`getResolvedDisplayGraph()` returns the normalized container and node graph so future desktop or 3D UI work does not need to resolve raw IDs in route components.

## Cloud Run Deployment

### Build Container

```bash
docker build -t marketing-portfolio .
```

### Run Container Locally

```bash
docker run --rm -p 8080:8080 marketing-portfolio
```

### Deploy To Cloud Run

Example deployment flow:

```bash
gcloud builds submit --tag REGION-docker.pkg.dev/PROJECT_ID/REPOSITORY/marketing-portfolio
gcloud run deploy marketing-portfolio \
  --image REGION-docker.pkg.dev/PROJECT_ID/REPOSITORY/marketing-portfolio \
  --platform managed \
  --region REGION \
  --allow-unauthenticated
```

Notes:

- The `Dockerfile` uses a standalone Next.js build.
- Cloud Run will provide `PORT`; the app and container are compatible with that runtime pattern.
- `/api/health` is available for basic health checks.
- No database is required for V1 because content is bundled from `/content`.

## Custom Domain Notes

Typical Cloud Run domain flow:

1. Verify your domain in Google Cloud.
2. Map the custom domain to the Cloud Run service.
3. Add the required DNS records at your domain provider.
4. Wait for SSL provisioning and DNS propagation.

Check current Google Cloud documentation for the latest exact commands and UI flow before production deployment.

## TODO Upgrade Paths

- MDX longform project narratives
- fake desktop shell
- draggable window manager
- 3D scene renderer
- CMS or admin panel
- Supabase or database-backed content storage
- real contact form backend

These are intentionally deferred. V1 prioritizes content structure and deployment readiness.
