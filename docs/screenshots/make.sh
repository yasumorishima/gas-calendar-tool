#!/bin/bash
# README用の画像・GIFを作り直す（Index.html を変更したら実行）
# 必要: python3, node + playwright (Chromium), ffmpeg
set -e
cd "$(dirname "$0")"
python3 make_mock.py
LANG=ja_JP.UTF-8 NODE_PATH=$(npm root -g) node capture.js
ffmpeg -loglevel error -y -f concat -safe 0 -i frames/list.txt \
  -vf "fps=12,scale=360:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle" \
  ../images/demo.gif
rm -rf frames mock.html
echo "done: docs/images/"
