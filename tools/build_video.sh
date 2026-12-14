#!/bin/zsh
# Builds the homepage hero loop + web versions of the featured films from the client's source footage.
# Usage: zsh tools/build_video.sh [--hero-only]   (source folders expected in ~/Downloads/Website*)
set -e
SRC=~/Downloads
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/video"
mkdir -p "$OUT"
HQ="$SRC/Website 4/wedding/HQ VIDEO 3th.mp4"

# Hero loop: curated cuts from the 4K wedding film, muted, fade in/out for a seamless loop.
# The bottom strip of the source carries the studio's burned-in watermark, so frames are cropped to 1920x960.
CUTS=(0.5:4.35 6.9:10.45 12.0:13.4 17.6:19.3 32.55:33.55 26.6:28.4 53.5:55.9)
FC=""; CAT=""; i=0
for c in $CUTS; do
  FC+="[0:v]trim=${c%%:*}:${c##*:},setpts=PTS-STARTPTS[s$i];"; CAT+="[s$i]"; i=$((i+1))
done
DUR=$(python3 -c "print(round(sum(float(b)-float(a) for a,b in (c.split(':') for c in '${CUTS[*]}'.split())),2))")
ffmpeg -v error -y -i "$HQ" -filter_complex "${FC}${CAT}concat=n=$i:v=1:a=0[cat];[cat]scale=1920:-2:flags=lanczos,crop=1920:960:0:0,fade=t=in:st=0:d=0.6,fade=t=out:st=$(python3 -c "print($DUR-0.75)"):d=0.7,format=yuv420p[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 24 -profile:v high -movflags +faststart "$OUT/hero-1080.mp4"
ffmpeg -v error -y -i "$OUT/hero-1080.mp4" -vf "scale=1280:-2:flags=lanczos" -an -c:v libx264 -preset slow -crf 26 -profile:v high -movflags +faststart "$OUT/hero-720.mp4"
ffmpeg -v error -y -ss 1.4 -i "$OUT/hero-1080.mp4" -frames:v 1 -q:v 3 "$OUT/hero-poster.jpg"

# Featured films (with sound) for the films section
film() { ffmpeg -v error -y -i "$1" -vf "scale=1920:-2:flags=lanczos,format=yuv420p" -r 25 -c:v libx264 -preset slow -crf 26 -profile:v high -c:a aac -b:a 128k -movflags +faststart "$OUT/$2.mp4"; }
[[ "$1" == "--hero-only" ]] && { ls -la "$OUT"; exit 0; }
film "$HQ" film-red-and-gold
film "$SRC/Website 3/wedding/Cri Wedding Teaser okk.mp4" film-kiran-mary
film "$SRC/Website/pre-wedding/Vasuki Teaser Final.mp4" film-vasuki-balaji
ls -la "$OUT"
