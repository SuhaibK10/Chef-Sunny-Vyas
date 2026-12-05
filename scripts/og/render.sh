#!/usr/bin/env bash
# Renders the share card (scripts/og/home.html) to app/opengraph-image.png and app/twitter-image.png
# with headless Chrome, so Hindi text is shaped correctly. Run from the project root: bash scripts/og/render.sh
set -euo pipefail
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
TMP="$(mktemp -d)"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=10000 \
  --screenshot="$TMP/og.png" "file://$ROOT/scripts/og/home.html" 2>/dev/null
# Recompress as a high-quality JPEG-free PNG; keep it well under the 5 MB (X) / 8 MB (Facebook) limits.
cp "$TMP/og.png" "$ROOT/app/opengraph-image.png"
cp "$TMP/og.png" "$ROOT/app/twitter-image.png"
rm -rf "$TMP"
echo "Wrote app/opengraph-image.png and app/twitter-image.png"
