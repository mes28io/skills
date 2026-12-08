#!/bin/bash
# Turn a roast (screenshot + 3 fixes) into a 1080×1350 reply image.
#   tools/roast/make-card.sh path/to/roast.js out.png
# roast.js sets window.ROAST = { handle, skill, accent, headline, image: 'their-screenshot.png',
#   fixes: [{ rule, now, fix, pin: [x%, y%] }, ...] }   (image path is relative to roast.js)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; DATA="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"; OUT="$2"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
REL=$(python3 -c 'import os,sys;print(os.path.relpath(sys.argv[1],sys.argv[2]))' "$DATA" "$HERE")
"$CHROME" --headless=new --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=2 --window-size=1080,1350 \
  --virtual-time-budget=5000 --screenshot="$OUT" "file://$HERE/card.html?data=$REL" 2>/dev/null
echo "card: $OUT"
