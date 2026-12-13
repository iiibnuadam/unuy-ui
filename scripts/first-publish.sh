#!/usr/bin/env bash
# One-time manual publish (npm needs the packages to exist before Trusted Publishing can be set up).
# Asks you to log in to npm and for your 2FA code.
# Usage: ./scripts/first-publish.sh [package-dir ...]   (default: tokens vue create-unuy-ui-app mcp)
set -euo pipefail
cd "$(dirname "$0")/.."
source ~/.nvm/nvm.sh >/dev/null 2>&1 && nvm use 24 >/dev/null || true

PACKAGES=("$@")
if [ ${#PACKAGES[@]} -eq 0 ]; then
  PACKAGES=(tokens vue create-unuy-ui-app mcp)
fi

npm whoami >/dev/null 2>&1 || npm login
pnpm install --frozen-lockfile
pnpm -r --filter "./packages/*" build
pnpm --filter @unuy/mcp test

trap 'rm -rf .tgz' EXIT
rm -rf .tgz && mkdir .tgz

for p in "${PACKAGES[@]}"; do
  N=$(node -p "require('./packages/$p/package.json').name")
  V=$(node -p "require('./packages/$p/package.json').version")
  if npm view "$N@$V" version >/dev/null 2>&1; then
    echo "skip $N@$V (already published)"
    continue
  fi
  mkdir -p ".tgz/$p"
  (cd "packages/$p" && pnpm pack --pack-destination "../../.tgz/$p")
  echo "→ publishing $N@$V"
  npm publish .tgz/$p/*.tgz --access public
done

echo "Done. Published versions:"
for p in "${PACKAGES[@]}"; do
  N=$(node -p "require('./packages/$p/package.json').name")
  echo "  $N => $(npm view "$N" version --loglevel=error)"
done
