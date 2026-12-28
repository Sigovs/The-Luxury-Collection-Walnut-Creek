#!/bin/sh
# Hero cut for the home page. shots.txt: id start length crop-width crop-x crop-y picture-height slowdown name
# Each shot fills the top <picture-height> px of 1080; the ground below is extended and darkened so the
# heading and brand logos never cover the car. Every crop ends above y=912 (burned-in subtitles).
# usage: build-hero.sh source.mp4 out-dir work-dir
set -e
SRC="$1"; OUT="$2"; W="$3"; HERE="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$W"; rm -f "$W"/[0-9]*.mp4
for p in $(awk '{print $7}' "$HERE/shots.txt" | sort -u); do
  ffmpeg -v error -nostdin -y -f lavfi -i color=black:s=1920x1080 -frames:v 1 -vf "format=gray,geq=lum='255*clip((Y-($p-90))/90,0,1)'" "$W/mask$p.png"
done
ffmpeg -v error -y -f lavfi -i color=black:s=1920x1080 -frames:v 1 -vf "format=rgba,geq=r=9:g=11:b=15:a='255*0.72*pow(clip((Y-690)/390,0,1),0.9)'" "$W/shade.png"
export SRC W
xargs -P 5 -L 1 sh -c '
h=$(( ($3 * $6 / 1920) / 2 * 2 )); [ $(($5 + h)) -le 912 ] || { echo "shot $0 reaches the subtitles"; exit 1; }
ffmpeg -v error -nostdin -y -ss $1 -t $2 -i "$SRC" -loop 1 -i "$W/mask$6.png" -loop 1 -i "$W/shade.png" -an -filter_complex "[0:v:0]crop=$3:$h:$4:$5,scale=1920:$6:flags=lanczos,unsharp=5:5:0.3:3:3:0,setsar=1,setpts=$7*PTS,minterpolate=fps=25:mi_mode=blend,pad=1920:1080,fillborders=bottom=$((1080 - $6)):mode=mirror,format=yuv420p,split[a][b];[b]scale=240:136,gblur=sigma=7,scale=1920:1080:flags=bicubic,format=yuv420p[s];[1]format=yuv420p,lutyuv=u=val:v=val,extractplanes=y,split=3[m1][m2][m3];[m2]scale=960:540[mu];[m3]scale=960:540[mv];[m1][mu][mv]mergeplanes=0x001020:yuv420p[m];[a][s][m]maskedmerge[g];[g][2]overlay=shortest=0,fps=25,format=yuv420p" -t $(printf %.2f $(echo "$2 * $7" | bc -l)) -c:v libx264 -preset veryfast -crf 11 "$W/$0.mp4"' < "$HERE/shots.txt"
for f in "$W"/[0-9]*.mp4; do echo "file '$f'"; done > "$W/list.txt"
N="$OUT/banner-lamborghini-urus-se-performante"
C="-an -c:v libx264 -preset fast -pix_fmt yuv420p -profile:v high -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart -write_tmcd 0"
ffmpeg -v error -nostdin -y -f concat -safe 0 -i "$W/list.txt" $C -level 4.1 -crf 23 -maxrate 3400k -bufsize 6800k "$N.mp4" &
ffmpeg -v error -nostdin -y -f concat -safe 0 -i "$W/list.txt" $C -vf scale=960:540:flags=lanczos -crf 24 -maxrate 1100k -bufsize 2200k "$N-mobile.mp4" &
wait
ffprobe -v error -show_entries format=duration,size -of compact "$N.mp4" "$N-mobile.mp4" 2>/dev/null || for f in "$N.mp4" "$N-mobile.mp4"; do ffprobe -v error -show_entries format=duration,size -of compact "$f"; done
