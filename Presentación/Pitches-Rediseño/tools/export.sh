#!/bin/zsh
# Exporta un deck a PDF (estado final de cada slide) y PNG de revisión. Uso: tools/export.sh Pitch
cd "$(dirname $0)/.."
N=$1
node tools/pdf.mjs "$N" || exit 1
rm -rf "revision/$N"; mkdir -p "revision/$N"
pdftoppm -r 50 -png "pdf/$N.pdf" "revision/$N/s" 2>/dev/null
echo "$N: $(ls revision/$N | wc -l | tr -d ' ') PNG"
