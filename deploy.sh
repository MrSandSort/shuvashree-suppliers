#!/bin/sh
set -eu
cd "$(dirname "$0")"
npm run build -- --base=/shuvashree-suppliers/
touch dist/.nojekyll
index_dir=$(mktemp -d)
export GIT_INDEX_FILE="$index_dir/index"
git_dir=$(git rev-parse --absolute-git-dir)
tree=$(cd dist && git --git-dir="$git_dir" --work-tree=. add -f . && git --git-dir="$git_dir" --work-tree=. write-tree)
if git rev-parse --verify --quiet refs/remotes/origin/gh-pages >/dev/null; then
  git fetch origin gh-pages
  commit=$(git commit-tree "$tree" -p origin/gh-pages -m "Publish $(git rev-parse --short HEAD)")
else
  commit=$(git commit-tree "$tree" -m "Publish $(git rev-parse --short HEAD)")
fi
git push origin "$commit:refs/heads/gh-pages"
