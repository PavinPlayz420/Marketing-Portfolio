# Repository Instructions

- Keep portfolio content in `/content` and keep UI components content-agnostic.
- Do not hardcode portfolio facts directly into route or presentational components.
- Preserve `DisplayMeta`, container relationships, and display-node mappings even if V1 does not fully render them visually.
- Avoid fake metrics, fake credentials, fake results, or invented verification links beyond clearly marked placeholders.
- Keep the frontend minimal until the later design pass. Prioritize content architecture, type safety, and future desktop or 3D extensibility.
- Validate content through Zod-backed loaders and keep `npm run validate:content` working.
- Run `npm run lint`, `npm run typecheck`, and `npm run validate:content` before claiming completion.
- Prefer extending the query layer in `lib/content` over importing raw content directly into pages.
- TODO upgrade paths should remain documented for MDX narratives, fake desktop shell, 3D scene renderer, CMS or admin panel, Supabase or database migration, and real contact form backend.
