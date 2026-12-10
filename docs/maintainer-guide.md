# Maintainer guide

## Local development

Use a current Node.js version compatible with the installed Next.js release. Run `npm ci`, then `npm run dev` and open http://localhost:3000. `npm run lint` runs ESLint; `npm run build` builds the production site and checks TypeScript; `npm start` serves that build.

## Configuration

Set local values in `.env.local`, never in Git. `NEXT_PUBLIC_SITE_URL` sets the site's metadata base. `NEXT_PUBLIC_WHATSAPP_NUMBER` enables WhatsApp links. The contact API uses `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and optionally `CONTACT_FROM_EMAIL`. `GITHUB_TOKEN` is optional for GitHub activity.

The current contact implementation logs submitted enquiries and reports success even if email delivery is not configured. Treat this as a known issue and check the current implementation before relying on delivery. Do not use real customer details for tests.

## Deployment and verification

Production is hosted on Vercel. Review the target project and environment before any change; secrets must stay in the hosting environment. Validate a preview or local production build, then confirm the actual deployment and key routes after an authorized release. Keep the previous deployment available for rollback. See GitHub issues and pull requests for outstanding work and constraints.
