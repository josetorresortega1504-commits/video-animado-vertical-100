#!/bin/bash
# Voz de un vídeo de datos (formato rápido): frase a frase, narrador a velocidad normal y pausas cortas.
# Uso: bash datos/voz.sh datos/01-venus
set -e
SK=/root/.claude/skills/hyperframes/scripts/plugin-cli.mjs
RAIZ=/home/user/video-animado
cd "$1"
VEL_NARRADOR=${VEL:-1.05} PAUSA_ESCALA=0.45 python3 $RAIZ/scripts/voz_voces.py guion.txt voz.wav
NODE_USE_ENV_PROXY=1 node $SK transcribe voz.wav --language es --model large-v3
echo "VOZ LISTA $1"
