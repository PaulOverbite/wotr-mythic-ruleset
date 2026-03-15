#!/usr/bin/env bash
# ============================================================
# init-repo.sh — wotr-mythic-ruleset
# Run once from the root of this folder to initialize git,
# set up branches, and push to GitHub.
#
# Usage:
#   chmod +x init-repo.sh
#   ./init-repo.sh
# ============================================================

set -e

REMOTE="https://github.com/PaulOverbite/wotr-PF2E-Conversion.git"
REPO_DIR="wotr-mythic-ruleset"

echo "==> Initializing git in $(pwd)"
git init
git add .
git commit -m "feat: initial scaffold — wotr-mythic-ruleset"

echo "==> Creating branches"
git checkout -b dev
git commit --allow-empty -m "chore: open dev branch"

# release branch — built LevelDB packs live here, never merged back
git checkout --orphan release
git reset --hard
git commit --allow-empty -m "chore: open release branch (built packs only)"

git checkout main 2>/dev/null || git checkout -b main
git checkout dev

echo "==> Adding remote"
git remote add origin "$REMOTE"

echo ""
echo "==> All set. When ready to push:"
echo "    git push -u origin main"
echo "    git push -u origin dev"
echo "    git push -u origin release"
echo ""
echo "==> To start a feature branch:"
echo "    git checkout -b feature/mythic-campaign-traits dev"
