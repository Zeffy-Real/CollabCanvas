#!/bin/bash
CHROME="$LOCALAPPDATA/Google/Chrome/Application/chrome.exe"
OUT="$(dirname "$0")"
FLAGS="--headless --disable-gpu --no-sandbox --window-size=1440,900 --virtual-time-budget=5000"
BASE="http://localhost:3000"

rm -f "$OUT"/*.png

echo "正在截图 CollabCanvas 各页面……"

"$CHROME" $FLAGS --screenshot="$OUT/01-landing.png" "$BASE/"                        2>&1 | grep "bytes written"
"$CHROME" $FLAGS --screenshot="$OUT/02-boards.png" "$BASE/boards"                   2>&1 | grep "bytes written"
"$CHROME" $FLAGS --screenshot="$OUT/03-editor.png" "$BASE/boards/lSy5_bCWFc1W"      2>&1 | grep "bytes written"
"$CHROME" $FLAGS --screenshot="$OUT/04-templates.png" "$BASE/templates"              2>&1 | grep "bytes written"
"$CHROME" $FLAGS --screenshot="$OUT/05-ai-copilot.png" "$BASE/boards/lSy5_bCWFc1W"  2>&1 | grep "bytes written"

echo ""
echo "截图完成，验证文件："
ls -la "$OUT"/*.png 2>/dev/null

echo ""
echo "检查 PNG 有效性："
for f in "$OUT"/*.png; do
  header=$(xxd -l 8 -p "$f" 2>/dev/null | tr -d '\n')
  if [ "$header" = "89504e470d0a1a0a" ]; then
    echo "VALID: $(basename $f) ($(stat -c%s "$f") bytes)"
  else
    echo "CORRUPT: $(basename $f)"
  fi
done
