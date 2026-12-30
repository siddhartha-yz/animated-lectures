#!/usr/bin/env bash
# Never replace an existing file, including an original reference.
set -euo pipefail
umask 077
case "${1:-}" in
  preview) frames=1200 ;;
  full) frames=9108 ;;
  *) echo "usage: $0 preview|full output.mp4" >&2; exit 2 ;;
esac
if [[ $# != 2 || $2 != *.mp4 || -e $2 || -L $2 ]]; then
  echo 'Choose a new .mp4 path.' >&2
  exit 2
fi
here=$(cd "$(dirname "$0")" && pwd)
mkdir -p -- "$(dirname -- "$2")"
dest=$(cd "$(dirname -- "$2")" && pwd)
work=$(mktemp -d "$dest/.e08.XXXXXX")
trap 'rm -f -- "$work/replay.mp4"; rmdir -- "$work"' EXIT
file="$work/replay.mp4"
RAYON_NUM_THREADS=1 node --expose-gc "$here/render.cjs" "$1" |
  ffmpeg -nostdin -n -loglevel error -xerror -threads 1 \
    -f rawvideo -framerate 60 -pix_fmt rgba -s 1920x1080 -i - -an -filter_threads 1 \
    -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709' \
    -c:v libx264 -threads 2 -preset veryfast -crf 15 -colorspace bt709 \
    -color_trc bt709 -color_primaries bt709 -movie_timescale 60000 -video_track_timescale 60000 "$file"
actual=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$file")
[[ "$actual" == "$frames" ]] || { echo "Expected $frames frames, got $actual" >&2; exit 1; }
ln -- "$file" "$2"
echo "$2 ($actual frames)"
