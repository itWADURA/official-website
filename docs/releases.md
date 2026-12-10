# Releases

A release is a reviewed snapshot of the website code, not proof that a deployment has passed production checks. The existing package version is 0.1.0; confirm the initial published version and release baseline before enabling automation.

Use conventional commit messages for changes intended to appear in release notes: `fix:` for fixes, `feat:` for features, and `!` or `BREAKING CHANGE:` for breaking changes. Keep other maintenance commits descriptive. Release Please can prepare a version and changelog PR for review; never merge a release PR without the owner's approval.

The initial workflow is manual and has GitHub release creation disabled. Before enabling automatic operation, validate it in a safe environment, agree on the first version and history, and confirm branch rules and token permissions. Release Please's default GitHub token may not trigger other workflows on its PRs; use an appropriately scoped GitHub App or other approved credential and verify CI rather than bypassing required checks.

A merge to main and the resulting Vercel deployment are separate from a GitHub release. Verify production after any authorized deployment. Roll back through Vercel to a previously verified deployment if needed, and record the reason; do not assume a tag alone changes production.
