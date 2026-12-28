#!/bin/bash
# Prints the posts added since the last successful deployment, one per line.
# Compared with that run instead of the previous push, so that posts from failed or cancelled runs aren't lost.
set -euo pipefail
base=$(gh api "repos/$GITHUB_REPOSITORY/actions/workflows/main.yml/runs?branch=master&status=success&per_page=1" \
  --jq '.workflow_runs[0].head_sha // empty')
if [ -z "$base" ] || ! git merge-base --is-ancestor "$base" HEAD; then
  echo "No usable previous deployment (${base:-none})" >&2
  exit 1
fi
echo "Compared with $base" >&2
git -c core.quotePath=false diff --name-only --diff-filter=A "$base" HEAD -- _posts
