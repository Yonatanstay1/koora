#!/usr/bin/env bash
# Builds the demo copy for https://koora.apps.mod8.ai into ./out (nothing is uploaded).
# Demo: prices come from the real site's files, booking requests are not sent, hidden from Google.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf out .next
export NEXT_PUBLIC_DEMO=1 NEXT_PUBLIC_LIVE_BASE=https://koorarentals.com
export NEXT_PUBLIC_SITE_URL=https://koora.apps.mod8.ai NEXT_PUBLIC_INQUIRY_MODE=whatsapp NEXT_PUBLIC_BEDS24_STATIC=1
npm run build
node scripts/prefix-assets.mjs
scripts/build-es.sh
node scripts/trim-demo.mjs
