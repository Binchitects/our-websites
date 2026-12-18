#!/bin/sh
# Render the social cards: tools/og/render.sh  (needs google-chrome)
set -e
cd "$(dirname "$0")"
shot() { # out query
  google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --window-size=1200,630 --virtual-time-budget=3000 --screenshot="$1" "file://$PWD/card.html?$2" >/dev/null 2>&1
}
shot ../../src/web/public/og.png "k=Self-hosted%20AI%20platform&h=Intelligence,%3Cbr%3E%3Cem%3Ekept%20in-house.%3C/em%3E&p=Chat,%20Code%20Arena,%20Core%20Intel,%20studio,%20meetings%20and%20agents%20on%20your%20GPUs,%20inside%20your%20network.&d=Farzan%20Arena"
shot ../../src/code-arena/public/og.png "k=Open-source%20coding%20agent&h=It%20plans,%3Cbr%3E%3Cem%3Eedits%20and%20checks.%3C/em%3E&p=One%20program%20for%20the%20terminal%20and%20an%20IDE.%20MIT%20licensed%20for%20Linux,%20macOS%20and%20Windows,%20with%20Farzan%20Arena%20or%20any%20model.&d=Code%20Arena"
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --window-size=1200,630 --virtual-time-budget=3000 --screenshot=../../src/binchitects/public/og.png "file://$PWD/studio.html" >/dev/null 2>&1
