#!/usr/bin/env bash
# Silent excerpts for the guide. Crop only the unoccupied caption strip.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
dir=${1:?usage: preview.sh OUTPUT_DIRECTORY [edge|projection|pen]}
case ${2:-all} in
  edge|projection|pen|all) ;;
  *) echo 'Choose edge, projection or pen.' >&2; exit 2 ;;
esac
mkdir -p "$dir"
preview() {
  if [[ ${target} != all && ${target} != "$4" ]]; then return; fi
  node "$here/../frame.cjs" "$1" "$2" - "$3" |
    ffmpeg -v error -nostdin -n -f rawvideo -pixel_format rgba -video_size 1920x1080 \
      -framerate 60 -threads 1 -i - -filter_complex_threads 1 \
      -filter_complex 'fps=15,crop=1920:900:0:0,scale=832:390:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle' \
      -threads 1 -loop 0 -final_delay 115 "$dir/$4.gif"
}
target=${2:-all}
preview L08 3207 720 edge
preview L10 3659 780 projection
preview L11 2832 840 pen
