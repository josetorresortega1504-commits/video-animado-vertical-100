# video-animado-vertical-100

Vídeos animados para YouTube hechos con HyperFrames (HTML + GSAP → MP4) para los canales «El Rincón del Dato» (español) y «Fact Nook» (inglés).

## Carpetas

| Carpeta | Qué hay |
|---|---|
| `scripts/` | Motor común: voz, transcripción, mezcla a −14 LUFS, música. |
| `largos/` | Vídeos largos 16:9 (`NN-tema/guion.txt` + `escenas.mjs`), arte compartido (`arte*.mjs`, `plantillas.mjs`), Shorts (`shorts-es/`, `shorts-en/`) y textos/miniaturas en `PUBLICAR/`. |
| `largos/07-easter-eggs/img/` | Ilustraciones del estilo detallado. |
| `datos/`, `episodios/`, `series-terror/` | Shorts verticales 9:16 (datos curiosos, episodios, series de terror). |
| `banners/` | Logos, banners y miniaturas de los canales. |
| `muestras/` | Pruebas de estilo. |
| `subir-youtube/`, `subir-youtube-EN/` | Subida a YouTube desde tu PC (necesita tu propio `client_secret.json`, que nunca se sube al repositorio). |

## Qué no está en el repositorio

Los `.mp4` y `.wav` (vídeos renderizados, voces y música, unos 27 GB), los `.zip` y las carpetas `video/` de cada episodio, que se regeneran. Para rehacer un vídeo largo hace falta su `voz.wav`:

```bash
cd largos/07-easter-eggs
node escenas.mjs                        # escribe video/
bash ../../episodios/render.sh largos/07-easter-eggs   # desde la raíz: render con y sin subtítulos
```

Más detalle en `COMO-REHACERLO.md`.
