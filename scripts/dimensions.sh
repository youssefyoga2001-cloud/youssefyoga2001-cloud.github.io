#!/usr/bin/env bash
# Regenerates the DIMENSIONS map in src/content.ts from the clips themselves.
# Paste the output over the existing map. Needs ffprobe on PATH.
set -euo pipefail
cd "$(dirname "$0")/../public/videos"
echo "export const DIMENSIONS: Record<string, readonly [number, number]> = {"
for f in *.mp4; do
  wh=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:nk=1 "$f" | tr -d '\r')
  echo "  'videos/$f': [${wh%,*}, ${wh#*,}],"
done
echo "}"
