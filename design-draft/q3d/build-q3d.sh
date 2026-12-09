#!/bin/sh
# Bundles the 3D preview (three.js v0.180.0, MIT licence) into studio-a7k2/preview/q3d.js.
# Needs esbuild and a local copy of three. Paths below are this machine's; change them if yours differ.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
THREE="${THREE_DIR:-$HOME/.hermes/hermes-agent/node_modules/three}"
ESB="${ESBUILD:-$HOME/.hermes/hermes-agent/node_modules/.bin/esbuild}"
OUT="${1:-$HERE/../../studio-a7k2/preview/q3d.js}"
"$ESB" "$HERE/index.js" --bundle --minify --format=iife --target=es2019 --legal-comments=eof \
  --alias:three="$THREE/build/three.module.js" --alias:three/examples="$THREE/examples" --outfile="$OUT"
ls -la "$OUT"
