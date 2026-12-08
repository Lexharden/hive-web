#!/usr/bin/env bash
# Regenera las capturas de la guía desde el código de HiveShock.
#   tools/capturas-app/capturar.sh [idioma es|en|pt-BR] [tema dark|light]
# Variables: HIVESHOCK_DIR (repo HiveShock-Avalonia; por defecto ../Cs/HiveShock-Avalonia junto a este repo).
# Compila en Release (sin la pestaña Diagnóstico), corre sobre una copia limpia con una carpeta de usuario vacía
# y deja en src/assets/guia/<idioma>/, como WebP sin pérdida, las que usan las páginas (necesita ImageMagick).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"
lang="${1:-es}"; theme="${2:-dark}"
dir="${lang%%-*}"
args=(); [ -n "${HIVESHOCK_DIR:-}" ] && args+=("-p:HiveShockDir=$HIVESHOCK_DIR")

dotnet build "$here/Capturas.csproj" -c Release -v q "${args[@]}"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cp -r "$here/bin/Release/net10.0" "$tmp/app"
rm -f "$tmp/app"/.hiveshock-*.json "$tmp/app"/.env
# Carpeta de usuario vacía: sin perfiles ni ajustes de quien ejecuta el script.
export HOME="$tmp/home" XDG_DATA_HOME="$tmp/home/.local/share" XDG_CONFIG_HOME="$tmp/home/.config"
mkdir -p "$XDG_DATA_HOME" "$XDG_CONFIG_HOME" "$tmp/png"
timeout 300 "$tmp/app/Capturas" "$tmp/png" "$lang" "$theme" 800

out="$root/src/assets/guia/$dir"
mkdir -p "$out"
# Solo se guardan las capturas que alguna página de la guía usa (en cualquier idioma).
n=0
for f in "$tmp/png"/*.png; do
  name="$(basename "${f%.png}").webp"
  grep -rqF "assets/guia/$dir/$name" "$root/src/content/guia" || continue
  magick "$f" -define webp:lossless=true "$out/$name"
  n=$((n + 1))
done
echo "$n capturas en $out (el resto no las usa ninguna página: añade la referencia en el Markdown y vuelve a correrlo)"
