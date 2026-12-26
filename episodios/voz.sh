#!/bin/bash
# Voz + tiempos de un episodio. Uso: bash episodios/voz.sh episodios/02-dinero
set -e
SK=/root/.claude/skills/hyperframes/scripts/plugin-cli.mjs
RAIZ=/home/user/video-animado
cd "$1"
node $SK tts guion.txt --voice em_alex --lang es --speed ${VELOCIDAD:-1.0} -o voz-bruta.wav
NODE_USE_ENV_PROXY=1 node $SK transcribe voz-bruta.wav --language es --model large-v3
mv transcript.json transcript-bruto.json
python3 $RAIZ/scripts/recortar_pausas.py voz-bruta.wav transcript-bruto.json voz.wav
NODE_USE_ENV_PROXY=1 node $SK transcribe voz.wav --language es --model large-v3
echo "VOZ LISTA $1"
