#!/usr/bin/env bash
set -euo pipefail

version="${RELEASE_VERSION:-}"
ref="${RELEASE_REF:-}"
sha="${RELEASE_SHA:-}"
dry_run="${RELEASE_DRY_RUN:-true}"

if [[ ! "$version" =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]]; then
  echo "Version must be a stable semantic version such as 0.7.0." >&2
  exit 1
fi
if [[ "$ref" != refs/heads/main ]] || [[ ! "$sha" =~ ^[0-9a-f]{40}$ ]]; then
  echo "Releases must target a full commit SHA from main." >&2
  exit 1
fi
if [[ "$dry_run" != true && "$dry_run" != false ]]; then
  echo "Dry-run value must be true or false." >&2
  exit 1
fi
node - "$version" <<'NODE'
const expected = process.argv[2];
const pkg = require('./package.json');
const lock = require('./package-lock.json');
if (pkg.version !== expected || lock.version !== expected || lock.packages[''].version !== expected) {
  console.error('Release version must match package.json and package-lock.json.');
  process.exit(1);
}
NODE

remote_head="$(git ls-remote --exit-code --heads origin refs/heads/main)"
if [[ "${remote_head%%[[:space:]]*}" != "$sha" ]] || [[ "$(git rev-parse HEAD)" != "$sha" ]]; then
  echo "Main changed since the workflow started; run the workflow again." >&2
  exit 1
fi
tag="v$version"
remote_tag="$(git ls-remote --tags origin "refs/tags/$tag")"
if [[ -n "$remote_tag" ]] || git show-ref --verify --quiet "refs/tags/$tag"; then
  echo "Tag $tag already exists; inspect it and its release before proceeding." >&2
  exit 1
fi
if [[ "$dry_run" == true ]]; then
  echo "Dry run passed: $tag would be created at $sha; no tag or release was created."
  exit 0
fi

git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git tag -a "$tag" "$sha" -m "Release $tag"
git push origin "refs/tags/$tag"
gh release create "$tag" --verify-tag --title "$tag" --generate-notes --latest
