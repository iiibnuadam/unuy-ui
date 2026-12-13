#!/usr/bin/env bash
# One-time manual publish (npm needs the packages to exist before Trusted Publishing can be set up).
# Asks you to log in to npm and for your 2FA code.
set -euo pipefail
cd "$(dirname "$0")/.."
source ~/.nvm/nvm.sh >/dev/null 2>&1 && nvm use 24 >/dev/null || true

npm whoami >/dev/null 2>&1 || npm login
pnpm install --frozen-lockfile
pnpm -r --filter "./packages/*" build

rm -rf .tgz && mkdir .tgz
for p in tokens vue create-unuy-ui-app mcp; do (cd packages/$p && pnpm pack --pack-destination ../../.tgz); done
for t in .tgz/*.tgz; do
  echo "→ publishing $t"
  npm publish "$t" --access public
done
rm -rf .tgz
echo "Done: $(npm view @unuy/tokens version) / $(npm view @unuy/vue version) / $(npm view @unuy/mcp version)"
