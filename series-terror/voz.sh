#!/bin/bash
# Voz de un episodio de terror: frase a frase (sin cortes dentro de palabras), más lenta y con pausas.
# Uso: bash series-terror/voz.sh series-terror/s1-llamada-p1
set -e
SK=/root/.claude/skills/hyperframes/scripts/plugin-cli.mjs
RAIZ=/home/user/video-animado
cd "$1"
if grep -q "^\[" guion.txt; then python3 $RAIZ/scripts/voz_voces.py guion.txt voz.wav; else python3 $RAIZ/scripts/voz_frases.py guion.txt voz.wav ${VELOCIDAD:-0.85}; fi
NODE_USE_ENV_PROXY=1 node $SK transcribe voz.wav --language es --model large-v3
echo "VOZ LISTA $1"
