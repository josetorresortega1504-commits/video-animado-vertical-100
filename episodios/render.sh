#!/bin/bash
# Render completo de un episodio: con y sin subtítulos + mezcla a -14 LUFS.
# Uso: bash episodios/render.sh episodios/02-dinero
set -e
SK=/root/.claude/skills/hyperframes/scripts/plugin-cli.mjs
RAIZ=/home/user/video-animado
E=$(cd "$1" && pwd); N=$(basename "$E")
cd "$E"
node escenas.mjs
python3 $RAIZ/scripts/mezcla.py "$E"
(cd video && node $SK render --fps 30 --quality delivery -o ../render-con-subs.mp4 --quiet 2>&1 | tail -1)
ffmpeg -loglevel error -y -i render-con-subs.mp4 -i sonido/mezcla.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$N-FINAL.mp4"
node escenas.mjs --sin-subtitulos
(cd video && node $SK render --fps 30 --quality delivery -o ../render-sin-subs.mp4 --quiet 2>&1 | tail -1)
ffmpeg -loglevel error -y -i render-sin-subs.mp4 -i sonido/mezcla.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$N-SIN-SUBTITULOS.mp4"
node escenas.mjs
echo "RENDER LISTO $N"
