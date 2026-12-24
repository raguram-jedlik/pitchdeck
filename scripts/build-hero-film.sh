#!/usr/bin/env bash
#
# Build the cover film: the e-POD on the bridge at sunset, then the
# cockpit, then the doors.
#
# The three source clips live in Pitch_Deck_Visuals/. Two of them carry
# the Gemini sparkle watermark burned into the bottom-right corner of
# every frame, so the build removes it with ffmpeg's delogo filter
# before the clips are cut together. The interior clip is clean and is
# passed straight through.
#
# The result replaces public/assets/epod-hero-loop.mp4 and the poster
# frame at public/assets/epod-reveal-poster.jpg.
#
# Usage: bash scripts/build-hero-film.sh [out_dir]

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="$ROOT/Pitch_Deck_Visuals"
OUT="${1:-$ROOT/public/assets}"

# The watermark: a four-point sparkle, roughly 50x50px, centred on
# (1160, 596) in the 1280x720 frame. The delogo box is padded around
# it so the whole shape is inside the interpolated region.
DELOGO="delogo=x=1126:y=562:w=68:h=68"

# Cross-dissolve between the three shots.
XF=0.6

# Durations of the source clips, in seconds. The xfade offsets are
# derived from these so the cut points stay right if a source clip is
# re-exported at a different length.
D_HERO=6.037333
D_INT=10.041667
D_DOOR=5.123

OFF1=$(awk "BEGIN{printf \"%.3f\", $D_HERO - $XF}")
OFF2=$(awk "BEGIN{printf \"%.3f\", $D_HERO + $D_INT - 2*$XF}")
TOTAL=$(awk "BEGIN{printf \"%.3f\", $D_HERO + $D_INT + $D_DOOR - 2*$XF}")
FADE_OUT=$(awk "BEGIN{printf \"%.3f\", $TOTAL - 0.4}")

echo "hero $D_HERO s | interior $D_INT s | doors $D_DOOR s -> ${TOTAL}s"

ffmpeg -y -v error \
  -i "$SRC/hero.mp4" \
  -i "$SRC/interior-2.mp4" \
  -i "$SRC/Door opening.mp4" \
  -filter_complex "\
    [0:v]${DELOGO},fps=24,scale=1280:720:flags=lanczos,setsar=1[v0];\
    [1:v]fps=24,scale=1280:720:flags=lanczos,setsar=1[v1];\
    [2:v]${DELOGO},fps=24,scale=1280:720:flags=lanczos,setsar=1[v2];\
    [v0][v1]xfade=transition=fade:duration=${XF}:offset=${OFF1}[x1];\
    [x1][v2]xfade=transition=fade:duration=${XF}:offset=${OFF2}[x2];\
    [x2]fade=t=in:st=0:d=0.4,fade=t=out:st=${FADE_OUT}:d=0.4,format=yuv420p[vout]" \
  -map "[vout]" -an \
  -c:v libx264 -profile:v high -level 4.0 -pix_fmt yuv420p \
  -crf 23 -preset slow -g 48 -movflags +faststart \
  "$OUT/epod-hero-loop.mp4"

# Poster: a frame of the bridge shot, before the fade-in has finished.
ffmpeg -y -v error -ss 1.2 -i "$OUT/epod-hero-loop.mp4" \
  -frames:v 1 -q:v 3 "$OUT/epod-reveal-poster.jpg"

ls -la "$OUT/epod-hero-loop.mp4" "$OUT/epod-reveal-poster.jpg"
ffprobe -v error -show_entries stream=width,height,r_frame_rate,nb_frames \
  -show_entries format=duration -of default=noprint_wrappers=1 \
  "$OUT/epod-hero-loop.mp4"
