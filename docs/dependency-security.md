# Dependency security

Dependabot checks npm dependencies weekly. Review security alerts promptly; do not wait for the weekly update when a serious advisory is published. For an update:

1. Read the advisory and check affected versions, configuration, and deployment exposure.
2. Update the affected dependencies and lockfile, keeping Next.js and `eslint-config-next` aligned.
3. Run `npm audit --omit=dev`, `npm audit`, `npm run lint`, and `npm run build`, plus tests relevant to the change.
4. Review and merge the update, verify the production deployment and its installed versions, and retain the previous deployment for rollback.

## Audit on 10 December 2026

The production build logs show Next.js 16.3.4. The local production audit flagged Next.js, sharp, and source-map-js; the full audit also flagged development dependencies. These are version-based findings, not proof of exploitation.

The site uses a static `next/og` image route; it does not appear to pass request-controlled content to `ImageResponse`. The source does not enable `dangerouslyAllowSVG`, configure remote image hosts, or use `use cache`; several advisories require those or other specific conditions. This is a source review, not a complete production exploitability assessment. Vercel-specific mitigations and actual exposure should be confirmed against each advisory; do not rely on a platform mitigation instead of upgrading.

The updated lockfile resolves Next.js 16.5.1 and sharp 0.35.6. The live site remains on the previous build until the update is deployed and verified.

References: [Next.js ImageResponse advisory](https://github.com/advisories/GHSA-vcvr-r3jv-pc5j), [Next.js image optimization advisory](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [Next.js use cache advisory](https://github.com/advisories/GHSA-673q-mjm6-r5xr), and [sharp advisory](https://github.com/advisories/GHSA-wq5f-xc86-pv6w).
