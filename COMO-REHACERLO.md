# Cómo rehacer «Los récords de GTA 6»

Todo se rehace desde esta carpeta (`video-animado/`). Necesitas Node 22 o superior, Python 3 con `numpy` y `soundfile`, y ffmpeg.

## Archivos

| Archivo | Qué es |
|---|---|
| `guion.txt` | El guion: una frase por línea y sin saltos dentro de una frase. |
| `voz-bruta.wav` → `voz.wav` | La voz tal como sale del TTS, y la misma voz con las pausas recortadas a 0,25 s como máximo. |
| `transcript.json` | El momento exacto de cada palabra de `voz.wav`. |
| `scripts/generar.mjs` | El generador: lee `transcript.json` y escribe la composición en `video/`. |
| `scripts/recortar_pausas.py` | Recorta los silencios largos sin acelerar la voz. |
| `scripts/musica.py` | Genera la música de fondo, original y siempre igual. |
| `scripts/mezcla.py` | Mezcla la voz, los efectos y la música, y deja el total a −14 LUFS. |
| `sonido/sfx/` | Efectos de Pixabay con licencia libre; ver `CREDITS.md`. |
| `video/` | El proyecto de HyperFrames (`index.html`, `compositions/mundo.html`, `compositions/subtitulos.html`). |

## 1 · Si cambias el guion o la voz

```bash
# voz gratis (em_alex = hombre, ef_dora = mujer)
npx hyperframes tts guion.txt --voice em_alex --lang es -o voz-bruta.wav

# tiempos de cada palabra de la voz bruta (NODE_USE_ENV_PROXY=1 solo hace falta detrás de un proxy)
NODE_USE_ENV_PROXY=1 npx hyperframes transcribe voz-bruta.wav --language es --model large-v3
mv transcript.json transcript-bruto.json

# recortar pausas (máx. 0,25 s) y volver a sacar los tiempos
python3 scripts/recortar_pausas.py voz-bruta.wav transcript-bruto.json voz.wav
NODE_USE_ENV_PROXY=1 npx hyperframes transcribe voz.wav --language es --model large-v3
cp voz.wav video/assets/voz.wav
```

Compara `transcript.json` con `guion.txt`. Si whisper escribe mal una palabra (por ejemplo «TAKETW»), añádela a `CORRECCIONES` al principio de `scripts/generar.mjs`.

Si cambias frases, revisa en `generar.mjs` las llamadas `P("palabra", n)`. Cada una devuelve el momento en que se dice esa palabra por n-ésima vez. Si una palabra ya no está en la voz, el generador se para y te dice cuál es.

## 2 · Generar la animación

```bash
node scripts/generar.mjs                    # vídeo completo, con subtítulos
node scripts/generar.mjs --hasta 9.8        # solo una prueba de los primeros segundos
node scripts/generar.mjs --sin-subtitulos   # versión sin subtítulos
```

## 3 · Sonido

```bash
python3 scripts/mezcla.py    # crea sonido/musica.wav y sonido/mezcla.wav (−14 LUFS, pico −1 dBTP; si no llega, repite con limitador)
```

Los efectos salen solos de `video/sonidos.json`, que escribe el generador con el tiempo de cada «pop», «whoosh», clic o golpe. El volumen de cada tipo se cambia en `MAPA`, dentro de `scripts/mezcla.py`.

## 4 · Comprobar

```bash
cd video
npx hyperframes check                     # sin errores (los avisos de zona segura de los subtítulos son esperables)
npx hyperframes snapshot --at 1,10,20,30,40,50   # capturas para revisar
```

## 5 · Renderizar y poner el audio final

```bash
cd video
node ../scripts/generar.mjs && npx hyperframes render --fps 30 --quality delivery -o ../render/con-subs.mp4
node ../scripts/generar.mjs --sin-subtitulos && npx hyperframes render --fps 30 --quality delivery -o ../render/sin-subs.mp4
node ../scripts/generar.mjs   # deja el proyecto otra vez con subtítulos
cd ..
ffmpeg -y -i render/con-subs.mp4 -i sonido/mezcla.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest video-FINAL.mp4
ffmpeg -y -i render/sin-subs.mp4 -i sonido/mezcla.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest video-SIN-SUBTITULOS.mp4

# comprobaciones finales
ffmpeg -i video-FINAL.mp4 -vf blackdetect=d=0.1:pix_th=0.05 -an -f null -   # no debe salir ninguna línea black_start
ffmpeg -i video-FINAL.mp4 -af ebur128 -f null -                               # «I:» alrededor de −14 LUFS
ffprobe -v error -show_entries format=duration -of csv=p=0 video-FINAL.mp4    # = duración de voz.wav
```

## 6 · Versión en inglés

Es la misma animación. Lo que cambia está en `scripts/generar.mjs`:
- `TEXTOS.en`: los textos en pantalla.
- `ANCLAS.en`: para cada momento del vídeo, la palabra inglesa en la que cae.

Los archivos de la versión inglesa están en `en/` (guion, voz y tiempos) y en `video-en/` (el proyecto de HyperFrames).

```bash
# voz (Michael, hombre con acento americano)
npx hyperframes tts en/guion.txt --voice am_michael --lang en-us -o en/voz-bruta.wav

# recortar silencios largos SIN tocar el arranque (medido en el propio audio)
ffmpeg -y -i en/voz-bruta.wav -af "silenceremove=stop_periods=-1:stop_duration=0.22:stop_threshold=-45dB:stop_silence=0.2" en/voz.wav

# tiempos de cada palabra: en inglés usar Parakeet, porque whisper se desfasa al final y se inventa frases
npx hyperframes models install parakeet      # solo la primera vez
cd en && npx hyperframes transcribe voz.wav --engine parakeet --language en && cd ..
cp en/voz.wav video-en/assets/voz.wav

node scripts/generar.mjs --idioma en          # (añade --sin-subtitulos para la otra versión)
python3 scripts/mezcla.py en                  # sonido/mezcla-en.wav a −14 LUFS
cd video-en && npx hyperframes render --fps 30 --quality delivery -o ../render/en-con-subs.mp4 && cd ..
ffmpeg -y -i render/en-con-subs.mp4 -i sonido/mezcla-en.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest video-EN-FINAL.mp4
```

Si cambias el guion inglés y una palabra ancla ya no está, el generador se para y te dice cuál falta en `ANCLAS.en`.

## Fuentes de los datos

| Dato | Fuente |
|---|---|
| $3.790 millones en el estreno | Take-Two, recogido por Make Tech Easier y VideoGamer |
| 90.421.491 visitas en 24 h y la filtración del primer tráiler | Guinness World Records |
| 475 millones de visitas en un día, sumando plataformas | Rockstar, a The Hollywood Reporter |
| GTA 5: unos 800 millones el primer día | NBC News |

**[COMPROBAR]** Las 32,5 millones de copias antes de salir: las webs no se ponen de acuerdo en si eran reservas o ventas del primer día.

## Descripciones de los Shorts
- Hashtags SIEMPRE en minúsculas y sin tildes (p. ej. #gta6 #shorts #datoscuriosos #musica), para que aparezcan en la búsqueda por hashtag.

## Estilo fijo de los vídeos (pedido de José)
«Que ya sea el tipo de vídeo que vamos a manejar: con animación.» Desde ahora, todos los vídeos muestran las acciones que cuenta la voz:
si abre una puerta, la puerta se abre; si sube o baja escaleras, se le ve subiendo o bajando; si camina, camina; si habla, mueve la boca.
Nada de escenas quietas con solo un acercamiento. Herramientas en scripts/terror.mjs: andar, abrirPuerta, girarManija, hablar, inclinar, colocar.
