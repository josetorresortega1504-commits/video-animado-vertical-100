# Formato «DatoBanana» para Fact Nook (inglés)

## Qué hace el canal (datos de vidIQ, 1 de enero de 2027)
- Creado en febrero de 2026. Solo Shorts, 125 vídeos, 39.700 suscriptores y 26,1 millones de visitas.
- Del 5 de diciembre al 1 de enero pasó de 605 a 39.700 suscriptores, con 68 vídeos nuevos (2 o 3 al día).
- Los que más funcionan: cámara escondida en el hotel (4,5 M), fuente con 3 botellas (3,7 M), dormir congelado 1000 años (1,6 M), rímel bajo el párpado (1,2 M), 20 minutos en el inodoro (1,0 M).
- Los que menos: noticias y famosos (médico de Maradona, 5 mil), Navidad (13 mil), El Niño (13 mil).

## La receta
1. Tema que le puede pasar a cualquiera: el cuerpo, el baño, el hotel, el móvil. Mejor con algo de miedo o asco.
2. La primera frase ya suelta la consecuencia. Sin saludo.
3. Una sola historia, de causa en causa. Deja un detalle pendiente y lo resuelve al final.
4. 40-75 segundos. Dibujo con contorno negro y cuerpos transparentes que enseñan el interior.
5. Subtítulos de 2-3 palabras arriba, blancos con borde y una palabra en color. Marca de agua tenue abajo.
6. Cierra con un dato o un giro, sin pedir «suscríbete».

## Cómo hacer otro
    python3 datos-en/voz.py datos-en/NN-tema CARPETA_MODELOS   # guion.txt → voz.wav + tiempos.json
    node datos-en/render.mjs datos-en/NN-tema --fotos 1,5,10    # fotos de prueba
    node datos-en/render.mjs datos-en/NN-tema                   # vídeo mudo (1 min aprox.) + sonidos.json
    python3 scripts/mezcla.py datos-en/NN-tema                  # voz + efectos + música a −14 LUFS
    ffmpeg -i video/mudo.mp4 -i sonido/mezcla.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k FINAL.mp4
Python: kokoro-onnx, soundfile, faster-whisper, numpy. El dibujo está en `toon.js` (herramientas) y `NN-tema/escena.js`.
