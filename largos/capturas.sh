#!/bin/bash
# Hojas de capturas de un largo (una por frase). Uso: bash largos/capturas.sh CARPETA DIR_SALIDA [tiempos,…]
set -e; D=$(realpath "$1"); O=$2; rm -rf "$O"; mkdir -p "$O"
TS=${3:-$(python3 -c "import json;print(','.join(f\"{s['fin']-.2:.2f}\" for s in json.load(open('$D/segmentos.json'))))")}
cd "$D/video"; npx -y hyperframes@0.10.78 snapshot --at "$TS" --no-end --keep -o "$O" >/dev/null 2>&1
mkdir "$O/o"; i=0; for t in $(ls "$O" | grep -o 'at-[0-9.]*s' | sed 's/at-//;s/s//' | sort -n); do cp "$O/at-${t}s.png" "$O/o/$(printf %03d $i).png"; i=$((i+1)); done
ffmpeg -v error -y -i "$O/o/%03d.png" -vf "scale=620:-1,tile=3x6" "$O/hoja-%d.jpg"; ls "$O"/hoja*
