# Releases

A release is a reviewed snapshot of the website code, not proof that a deployment has passed production checks. The existing package version 0.1.0 is the proposed starting baseline; no release or tag currently exists. Tags are intended to use the `vX.Y.Z` format. The bootstrap commit excludes the pre-existing non-conventional history from generated notes. Confirm the first published version before enabling automation.

Use conventional commit messages for changes intended to appear in release notes: `fix:` for fixes, `feat:` for features, and `!` or `BREAKING CHANGE:` for breaking changes. Keep other maintenance commits descriptive. Release Please can prepare a version and changelog PR for review; never merge a release PR without the owner's approval.

A dry run against the existing main-branch history found no parseable conventional commits and would open no release PR. A second dry run on the release branch loaded the manifest and baseline and found no user-facing commits to release. Future merged commits must follow the convention. The initial workflow is manual and has GitHub release creation disabled. Before enabling automatic operation, validate it in a safe environment, agree on the first version and history, and confirm branch rules and token permissions. Release Please's default GitHub token may not trigger other workflows on its PRs; use an appropriately scoped GitHub App or other approved credential and verify CI rather than bypassing required checks.

A merge to main and the resulting Vercel deployment are separate from a GitHub release. Verify production after any authorized deployment. Roll back through Vercel to a previously verified deployment if needed, and record the reason; do not assume a tag alone changes production.
