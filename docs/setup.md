# itWADURA official website

Marketing and portfolio website for itWADURA, built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Getting started

Use Node 24 (also recorded in `.nvmrc`), then install dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Copy `.env.example` to `.env.local` to configure optional integrations. Restart the development server after changing environment variables.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build and run TypeScript checks. |
| `npm start` | Serve a completed production build. |

## Project structure

- `app/page.tsx` assembles the homepage sections in `app/components/templates`.
- `app/work/[slug]/page.tsx` generates case studies from the projects in `lib/constants.ts`.
- `lib/constants.ts` holds navigation, services, industries, FAQs, and portfolio content. Add verified client quotes in `lib/testimonials.ts`; the section is hidden while the list is empty.
- `app/api/contact` handles quote requests; `app/api/github-activity` provides GitHub activity with fallback data.
- `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, and `app/opengraph-image.tsx` define site metadata and search/social assets.
- `public/brand` contains the logo pack and its usage guidance; `public/work` contains portfolio screenshots.

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, sitemap, and robots. Defaults to `https://www.itwadura.com`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format. WhatsApp links are hidden if unset. |
| `CLOUDFLARE_EMAIL_API_TOKEN` | Server-only API token scoped to Cloudflare Email Sending. |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID for the Cloudflare Email Sending account. |
| `CONTACT_FROM_EMAIL` | Sender address on a domain onboarded for Cloudflare Email Sending. |
| `GITHUB_TOKEN` | Optional token for the GitHub activity endpoint. |

The contact endpoint sends through Cloudflare Email Sending to `info@itwadura.com`, where the existing routing Worker forwards to both team inboxes. Cloudflare's free sending plan requires this destination to be verified and the sender domain to be onboarded. Configure all three values in the deployment environment; never commit the token. An unconfigured or failed delivery returns an error and enquiries are not logged. Production configuration and end-to-end delivery must be verified before relying on the form. The GitHub activity endpoint returns fallback entries if the API request fails or yields no matching activity.
