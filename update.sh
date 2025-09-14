#!/usr/bin/env bash
set -e

echo "➡️ Preparing Termux environment..."
pkg update -y && pkg upgrade -y
pkg install -y nodejs-lts git

echo "➡️ Backing up current project..."
BACKUP="${PWD}-backup-$(date +%F-%H%M)"
cd ..
cp -r "$(basename "$OLDPWD")" "$BACKUP"
cd "$OLDPWD"

echo "➡️ Installing deps (clean)..."
rm -rf node_modules .vite .cache 2>/dev/null || true
npm ci || npm i
npm rebuild esbuild --build-from-source

echo "➡️ Checking common pitfalls..."
# Ensure only one Vite config exists
[ -f vite.config.js ] && [ -f vite.config.mjs ] && rm -f vite.config.mjs && echo "Removed duplicate vite.config.mjs"
# Ensure Tailwind content paths exist
grep -q "src" tailwind.config.js || sed -i 's/content:.*/content:\ \[\".\\/index.html\",\".\\/src\\/\\*\\*\\/*.{js,jsx,ts,tsx}\"\],/' tailwind.config.js

echo "➡️ Launching dev server..."
npm run dev -- --host --port 5173
