#!/bin/bash
# Voz ya hecha -> tiempos, escenas, mezcla y render. Uso: bash largos/en-09-random-encounters/hacer.sh (python con numpy/soundfile en el PATH)
set -e
cd "$(dirname "$0")/../.."; D=largos/en-09-random-encounters
(cd $D && node escenas.mjs); sed -i 's/lang="es"/lang="en"/' $D/video/index.html
[ -f sonido/sfx/terror-golpe.wav ] || python3 scripts/sfx_terror.py
python3 scripts/mezcla.py $D
(cd $D/video && npx -y hyperframes@0.10.78 render --fps 30 --quality delivery -o ../mudo.mp4 --quiet)
ffmpeg -v error -y -i $D/mudo.mp4 -i $D/sonido/mezcla.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest $D/en-09-FINAL.mp4
echo LISTO
