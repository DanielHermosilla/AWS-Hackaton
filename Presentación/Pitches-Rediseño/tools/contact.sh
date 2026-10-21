#!/bin/zsh
# Hoja de contacto por deck a partir de revision/<deck>/s-*.png
cd "$(dirname $0)/.."
for N in ${@:-Pitch V2-Motor}; do
  F=revision/contacto-$N.html
  { echo "<html><body style='margin:0;background:#ddd;font:14px -apple-system'><div style='display:grid;grid-template-columns:repeat(4,400px);gap:8px;padding:8px'>"
    for p in revision/$N/s-*.png; do echo "<figure style='margin:0'><img src='../$p' style='width:400px;display:block'><figcaption>${p:t:r}</figcaption></figure>"; done
    echo "</div></body></html>"; } > $F
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1640,1060 --screenshot=revision/contacto-$N.png "file://$PWD/$F" 2>/dev/null
done
ls revision/*.png
