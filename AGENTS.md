# Working in this repository

This is the itWADURA marketing and portfolio website (Next.js App Router, React, TypeScript, Tailwind CSS). Preserve its public-facing brand and existing user work.

## Map

- `app/page.tsx`: homepage composition; sections live in `app/components/templates/`.
- `app/work/[slug]/page.tsx`: generated project pages; content is in `lib/constants.ts`.
- `app/api/contact/route.ts`: enquiry delivery via Resend; `app/api/github-activity/route.ts`: GitHub activity.
- `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`: metadata and search configuration.
- `public/brand/`: brand assets and usage guidance; `public/work/`: project images.
- `lib/testimonials.ts`: real testimonials; an empty list hides the section.

## Working rules

- Inspect the working tree and relevant code first; do not discard unrelated changes.
- Keep changes scoped, preserve public URLs and factual claims, and do not invent testimonials or results.
- Never commit secrets or log enquiry contents. Do not deploy, merge, or change production configuration without authorization.
- Run `npm run lint`, `npm run build`, and `npm run test:e2e` for code changes; add focused tests for affected user flows. Document any checks not run.
- Read `docs/maintainer-guide.md` only when setup, deployment, or integrations are relevant; read `docs/dependency-security.md` when changing dependencies.
