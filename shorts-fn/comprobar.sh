#!/bin/bash
# Comprobación final de un MP4: formato, volumen, tramos negros y hoja de fotogramas. Uso: bash comprobar.sh video.mp4 hoja.png
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt:format=duration,size -of compact "$1"
ffmpeg -hide_banner -i "$1" -af ebur128=peak=true -vf blackdetect=d=0.15:pix_th=0.05 -f null - 2>&1 | grep -E 'black_start|^ +(I|Peak):' | tail -4
ffmpeg -v error -y -i "$1" -vf "fps=1/1.6,scale=300:-1,tile=9x2" -frames:v 1 "$2"
