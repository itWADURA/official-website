# Releases

A GitHub release records a reviewed code snapshot; it does not deploy the website. The first release is planned as `v0.7.0`. No tag or release is created when the release workflow or its pull request is merged.

## Prepare

1. Make changes through reviewed pull requests and merge only with the owner's approval. Update `package.json` and `package-lock.json` together in a reviewed PR before each release. The version must be a stable semantic version such as `0.7.0`.
2. Confirm the desired code is on `main`, check the Vercel deployment separately, and review the version and release notes context.
3. In GitHub Actions, run **Publish release** on `main` with the version and **dry_run** enabled. The workflow runs lint, build, and Playwright, then validates the version, main commit, and tag availability without publishing.

## Publish

With the owner's authorization, run the same workflow on `main`, enter the version, and set **dry_run** to false. The workflow reruns the checks, verifies the tested commit is still the tip of `main`, creates an annotated `vX.Y.Z` tag, and publishes a GitHub release with generated notes. It never pushes to `main` or merges a PR. The default GitHub Actions token needs only repository contents write permission for the publish job; no separate GitHub App is needed.

If the tag push succeeds but GitHub release creation fails, the tag may exist without a release. Inspect the tag and workflow logs; do not delete or move an existing tag automatically. If the tag points to the intended verified commit, create the missing release for that existing tag with `gh release create vX.Y.Z --verify-tag --generate-notes --latest`, with the owner's authorization. Otherwise investigate before taking action.

A merge to `main` and the resulting Vercel deployment are separate from a GitHub release. Verify production after any authorized deployment. Roll back through Vercel to a previously verified deployment if needed, and record the reason; a tag alone does not change production.
