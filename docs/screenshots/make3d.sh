#!/bin/bash
# README用の3Dアニメーション（docs/images/overview3d.gif）を作り直す
# 必要: node + playwright (Chromium), npm（three.js の取得）, ffmpeg
set -e
cd "$(dirname "$0")"
trap 'rm -rf frames3d three.module.js three-*.tgz' EXIT
npm pack --silent three@0.170.0 >/dev/null
tar xzf three-0.170.0.tgz --strip-components=2 package/build/three.module.js
NODE_PATH=$(npm root -g) node capture3d.js
[ -z "$KEEP_FRAMES" ] || cp -r frames3d "$KEEP_FRAMES"
ffmpeg -loglevel error -y -framerate 15 -i frames3d/%04d.png \
  -vf "split[a][b];[a]palettegen=max_colors=128:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" \
  ../images/overview3d.gif
echo "done: docs/images/overview3d.gif"
