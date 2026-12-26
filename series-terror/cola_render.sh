#!/bin/bash
# Renderiza en serie: espera a que no haya otro render.sh en marcha y lanza el siguiente.
cd /home/user/video-animado
for d in "$@"; do
  while pgrep -f "episodios/render.sh" >/dev/null; do sleep 10; done
  bash episodios/render.sh series-terror/$d > series-terror/$d/render.log 2>&1
done
