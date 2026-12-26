#!/bin/bash
# Renderiza en serie los vídeos de datos que se le pasen (espera a que no haya otro render en marcha).
cd /home/user/video-animado
for d in "$@"; do
  while pgrep -f "episodios/render.sh" >/dev/null; do sleep 10; done
  bash episodios/render.sh datos/$d > datos/$d/render.log 2>&1
done
