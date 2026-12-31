#!/usr/bin/env bash
# Second build of the same site in Spanish, placed under out/es. Run after the English build.
set -euo pipefail
cd "$(dirname "$0")/.."
W=.es-build
rm -rf "$W" && mkdir "$W"
cp -r app components data lib *.json *.mjs *.ts "$W"/
mkdir "$W/public" && cp -r public/og "$W/public/"
ln -s "$PWD/node_modules" "$W/node_modules"
node scripts/es-apply.mjs "$W"
( cd "$W" && BASE_PATH=/es NEXT_PUBLIC_LIVE_BASE=https://koorarentals.com NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://koorarentals.com}/es" npx next build --webpack )
rm -rf out/es && mv "$W/out" out/es
rm -f out/es/sitemap.xml out/es/robots.txt
rm -rf "$W"
