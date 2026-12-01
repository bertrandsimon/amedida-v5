#!/usr/bin/env bash
# Re-encode the homepage hero video for web (small size, fast Vercel delivery).
# Requires: brew install ffmpeg

set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${ROOT}/public/videos/amedida-video.source.mp4"
HERO="${ROOT}/public/videos/amedida-video.mp4"
POSTER="${ROOT}/public/images/hero-video-poster.jpg"

if [[ ! -f "$SRC" ]]; then
  echo "Place the master file at: public/videos/amedida-video.source.mp4"
  exit 1
fi

ffmpeg -y -i "$SRC" -t 12 -an \
  -vf "scale=1280:-2:flags=lanczos" \
  -c:v libx264 -profile:v main -pix_fmt yuv420p \
  -crf 28 -preset slow -movflags +faststart \
  "$HERO"

ffmpeg -y -i "$HERO" -ss 2 -vframes 1 -q:v 3 "$POSTER"

echo "Done: $(ls -lh "$HERO" "$POSTER")"