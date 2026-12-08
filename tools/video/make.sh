#!/bin/bash
# Build everything for one drop:  tools/video/make.sh drops/02-paywall-that-converts [--test]
#   --test : only renders review frames (fast) into <drop>/.review/
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; DROP="$(cd "$1" && pwd)"; MODE="${2:-}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir -p "$DROP/.review"
if [ "$MODE" = "--test" ]; then
  # 2 frames per screen (before, after) + mid-dissolve + end card
  T=$(node -e 'const s=+process.argv[1];let a=[];for(let k=0;k<s;k++){const b=0.5+k*3;a.push((b+0.6).toFixed(2),(b+1.7).toFixed(2),(b+2.8).toFixed(2))}a.push((0.5+s*3+2.5).toFixed(2));console.log(a.join(","))' "$(node -e "global.window={};require('$DROP/drop.js');console.log(window.DROP.count)")")
  node "$HERE/record.mjs" "$DROP" "$TMP/f" 30 1 "$T"
  ffmpeg -v error -y -i "$TMP/f/f_%04d.png" -vf "scale=360:-1,tile=6x$(( ( $(ls "$TMP/f" | grep -c png) + 5 ) / 6 ))" -frames:v 1 "$DROP/.review/sheet.png"
  echo "review sheet: $DROP/.review/sheet.png"; exit 0
fi
node "$HERE/record.mjs" "$DROP" "$TMP/f" 30 2
ffmpeg -v error -y -framerate 30 -i "$TMP/f/f_%04d.png" -vf "scale=1080:1080:flags=lanczos,format=yuv420p" \
  -c:v libx264 -profile:v high -level 4.0 -preset slow -crf 16 -movflags +faststart "$DROP/video.mp4"
ffmpeg -v error -y -ss 0.4 -t 9.2 -i "$DROP/video.mp4" -vf "fps=15,scale=540:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=160[p];[b][p]paletteuse=dither=bayer:bayer_scale=3" "$DROP/before-after.gif"
ffmpeg -v error -y -i "$DROP/video.mp4" -vf "fps=1/1.5,scale=360:-1,tile=6x4" -frames:v 1 "$DROP/.review/full-sheet.png"
"$CHROME" --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1100,1000 --virtual-time-budget=4000 \
  --screenshot="$DROP/compare.png" "file://$HERE/gallery.html?drop=$(python3 -c 'import os,sys;print(os.path.relpath(sys.argv[1],sys.argv[2]))' "$DROP" "$HERE")&only=1" 2>/dev/null
ffprobe -v error -show_entries format=duration,size -of compact "$DROP/video.mp4"
echo "built: video.mp4  before-after.gif  compare.png  (.review/full-sheet.png for QA)"
