#!/bin/bash
# Cola única de renders: se le pasan rutas (series-terror/x o datos/y) y las hace de una en una.
cd /home/user/video-animado
for d in "$@"; do
  while pgrep -f "episodios/render.sh" >/dev/null; do sleep 10; done
  bash episodios/render.sh $d > $d/render.log 2>&1
done
