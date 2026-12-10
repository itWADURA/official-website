# Maintainer guide

## Local development

Use a current Node.js version compatible with the installed Next.js release. Run `npm ci`, then `npm run dev` and open http://localhost:3000. `npm run lint` runs ESLint; `npm run build` builds the production site and checks TypeScript; `npm start` serves that build.

## Configuration

Copy `.env.example` to `.env.local` and set local values there, never in Git. `NEXT_PUBLIC_SITE_URL` sets the site's metadata base. `NEXT_PUBLIC_WHATSAPP_NUMBER` enables WhatsApp links. The contact API uses `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and optionally `CONTACT_FROM_EMAIL`. `GITHUB_TOKEN` is optional for GitHub activity.

The contact endpoint requires both the Resend API key and recipient to send email. It returns an error when delivery is unavailable and does not log enquiry contents. Use `npm run test:e2e` after a production build; its local server overrides delivery settings so tests cannot send real enquiries.

## Deployment and verification

Production is hosted on Vercel. Review the target project and environment before any change; secrets must stay in the hosting environment. Validate a preview or local production build, then confirm the actual deployment and key routes after an authorized release. Keep the previous deployment available for rollback. See GitHub issues and pull requests for outstanding work and constraints.
