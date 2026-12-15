#!/bin/bash
BASE=https://5cc07ab9-a15e-457f-9a1f-2d11ad8aeb35.preview.emergentagent.com
OUTDIR=/app/frontend/public/downloads/html-pages
mkdir -p "$OUTDIR" /tmp/dumps
PAIRS="/:index /services:services /solutions:solutions /industries:industries /about:about /blog:blog /projects:projects /contact:contact"
for k in services:service industries:industry blog:blog; do
  kind=${k%%:*}; pre=${k##*:}
  for s in $(curl -s "https://digital-broadways.vercel.app/api/$kind" | python3 -c "import sys,json;print(' '.join(i['slug'] for i in json.load(sys.stdin)))"); do
    PAIRS="$PAIRS /$kind/$s:$pre-$s"
  done
done
for p in $PAIRS; do
  path="${p%%:*}"; name="${p##*:}"
  timeout 60 google-chrome --headless=new --no-sandbox --disable-gpu --window-size=1440,900 --virtual-time-budget=12000 --dump-dom "$BASE$path" > "/tmp/dumps/$name.html" 2>/dev/null
  if python3 /app/scripts/export_static_home.py "/tmp/dumps/$name.html" "$OUTDIR/$name.html" "$BASE" >/dev/null 2>&1; then echo "OK $name"; else echo "FAIL $name"; fi
done
cp "$OUTDIR/index.html" /app/frontend/public/downloads/digital-broadways-homepage.html
cd /app/frontend/public/downloads && rm -f digital-broadways-html-pages.zip && zip -rqj digital-broadways-html-pages.zip html-pages/*.html
echo "ALL DONE"
