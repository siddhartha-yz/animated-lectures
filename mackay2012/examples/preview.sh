#!/usr/bin/env bash
# Render silent course guide previews. Crop only the empty subtitle band in these thumbnails.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
dir=${1:-.}
mkdir -p "$dir"
preview() {
  node "$here/../frame.cjs" "$1" "$2" - "$3" |
    ffmpeg -nostdin -v error -n -f rawvideo -pixel_format rgba -video_size 1920x1080 \
      -framerate 60 -threads 1 -i - -filter_complex_threads 1 \
      -filter_complex 'fps=15,crop=1920:900:0:0,scale=832:390:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle' \
      -threads 1 -loop 0 -final_delay 115 "$dir/$4.gif"
}
preview L01 0 690 opening
preview L13 1540 720 walk
preview L16 410 480 chalk
