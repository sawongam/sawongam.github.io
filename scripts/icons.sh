#!/usr/bin/env bash
# Renders every icon size from assets/favicon.svg.
# Needs librsvg (rsvg-convert) and ImageMagick (magick).
set -euo pipefail

cd "$(dirname "$0")/../assets"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# iOS rounds the corners itself, so the touch icon is a full square.
sed 's/ rx="14"//' favicon.svg > "$tmp/square.svg"
# Android may crop to a circle: shrink the mark into the 80% safe zone.
sed -e 's/ rx="14"//' \
    -e 's|<g fill="none"|<g transform="translate(6.4 6.4) scale(0.8)" fill="none"|' \
    favicon.svg > "$tmp/maskable.svg"

for size in 16 32 48; do
  rsvg-convert -w "$size" -h "$size" favicon.svg -o "$tmp/ico-$size.png"
done
magick "$tmp"/ico-{16,32,48}.png ../favicon.ico

rsvg-convert -w 180 -h 180 "$tmp/square.svg"   -o apple-touch-icon.png
rsvg-convert -w 192 -h 192 favicon.svg         -o icon-192.png
rsvg-convert -w 512 -h 512 favicon.svg         -o icon-512.png
rsvg-convert -w 512 -h 512 "$tmp/maskable.svg" -o icon-maskable-512.png

for png in apple-touch-icon.png icon-192.png icon-512.png icon-maskable-512.png; do
  magick "$png" -strip -define png:compression-level=9 "$png"
done

echo "icons written to assets/ and favicon.ico"
