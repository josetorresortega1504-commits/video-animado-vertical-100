#!/bin/bash
# Mezcla y render final de un Short. Uso: [MUSICA_BPM=.. MUSICA_ACORDES=0-2] bash shorts-fn/render.sh shorts-fn/01-parrot
# Necesita python3 con numpy y soundfile en el PATH.
set -e
cd "$(dirname "$0")/.."; D=$1; N=$(basename "$D")
DUR=$(grep -o 'data-duration="[0-9.]*"' "$D/video/index.html" | head -1 | grep -o '[0-9.]*')
ffmpeg -v error -y -i "$D/voz.wav" -af "apad" -t "$DUR" "$D/video/assets/voz.wav"
python3 scripts/mezcla.py "$D"
(cd "$D/video" && npx -y hyperframes@0.10.78 render --fps 30 --quality delivery -o ../mudo.mp4 --quiet)
ffmpeg -v error -y -i "$D/mudo.mp4" -i "$D/sonido/mezcla.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest "$D/$N-FINAL.mp4"
echo "LISTO $N"
