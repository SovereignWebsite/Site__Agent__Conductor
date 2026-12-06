#!/bin/bash
# Mux video + synthesised audio, then make a 12-frame contact sheet from the final MP4.
set -e
cd "$(dirname "$0")/.."
O=out/v0.1
ffmpeg -v error -y -i $O/video_noaudio.mp4 -i $O/audio.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $O/emoji-timelapse-v0.1.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/emoji-timelapse-v0.1.mp4)
mkdir -p work/sheet; rm -f work/sheet/*.png
for i in $(seq 0 11); do
  T=$(python3 -c "print(round(($i+0.5)*$D/12,2))")
  ffmpeg -v error -y -ss $T -i $O/emoji-timelapse-v0.1.mp4 -frames:v 1 -vf "scale=360:640,drawtext=fontfile=/usr/share/fonts/opentype/inter/Inter-Bold.otf:text='t=$T s':x=8:y=h-34:fontsize=24:fontcolor=white:box=1:boxcolor=black@0.7" work/sheet/$(printf %02d $i).png
done
ffmpeg -v error -y -pattern_type glob -i 'work/sheet/*.png' -filter_complex tile=6x2 $O/contact-sheet.png
echo "duration $D"
