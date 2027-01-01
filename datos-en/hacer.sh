#!/bin/bash
# Vídeo completo. Uso: bash datos-en/hacer.sh datos-en/02-gum nombre-salida   (python3 necesita numpy y soundfile)
set -e; A=$(cd "$(dirname "$0")" && pwd); D=$(cd "$1" && pwd); O="$D/$2-FINAL.mp4"
node "$A/render.mjs" "$D" & R=$!
# la mezcla necesita video/sonidos.json, que escribe el render al empezar
rm -f "$D/video/sonidos.json"; until [ -s "$D/video/sonidos.json" ] || ! kill -0 $R 2>/dev/null; do sleep 0.3; done
python3 "$A/../scripts/mezcla.py" "$D"; wait $R
ffmpeg -v error -y -i "$D/video/mudo.mp4" -i "$D/sonido/mezcla.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$O"
ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames -of csv=p=0 "$O"
ffmpeg -i "$O" -af ebur128=peak=true -vf blackdetect=d=0.1:pix_th=0.05 -f null - 2>&1 | grep -E 'black_start|^ +I:|^ +Peak:' || true
