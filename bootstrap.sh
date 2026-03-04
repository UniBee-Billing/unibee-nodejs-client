#!/usr/bin/env bash
# Full bootstrap: generate SDK → npm install → (optional) build.
# Run from repo root: ./bootstrap.sh
# If Docker hangs (e.g. WSL): PREFER_JAR=1 ./bootstrap.sh

set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "UniBee Node.js SDK — bootstrap"
echo ""

echo "[1/3] Generating SDK (spec → generator)..."
if [ -n "$PREFER_JAR" ]; then
  echo " PREFER_JAR=1: using Java JAR instead of Docker"
fi
if [ -f "${SCRIPT_DIR}/generate.sh" ]; then
  bash "${SCRIPT_DIR}/generate.sh"
else
  echo " generate.sh not found. Aborting."
  exit 1
fi
echo ""

echo "[2/3] npm install..."
if command -v npm &>/dev/null; then
  npm install
else
  echo " 'npm' not found. Install Node.js and run: npm install"
  exit 1
fi
echo ""

echo "[3/3] Build (optional)..."
if [ -z "${SKIP_BUILD}" ] && npm run build &>/dev/null; then
  echo " Build done."
else
  echo " Skip (SKIP_BUILD=1) or build failed. Run: npm run build"
fi
echo ""

echo "Done. Try: node -e \"const unibee = require('./dist/api'); console.log(Object.keys(unibee).slice(0,5))\""
echo ""
