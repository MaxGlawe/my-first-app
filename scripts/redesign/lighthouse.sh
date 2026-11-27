#!/usr/bin/env bash
# Redesign-Prüfung: Lighthouse mobil, mehrere Läufe.  lighthouse.sh <url> <zielordner> <läufe>
URL="$1"; L="$2"; N="${3:-3}"; mkdir -p "$L"
export CHROME_PATH="${CHROME_PATH:-C:/Program Files/Google/Chrome/Application/chrome.exe}"
for n in $(seq 1 "$N"); do
  npx --yes lighthouse "$URL" --quiet --chrome-flags="--headless=new" \
    --only-categories=performance,accessibility,seo,best-practices \
    --output=json --output-path="$L/lauf-$n.json" >/dev/null 2>&1
  node -e "
const r=require(process.argv[1]);const c=r.categories;const a=r.audits;
console.log('Lauf $n:',Object.keys(c).map(k=>k+'='+Math.round(c[k].score*100)).join('  '),'| LCP',a['largest-contentful-paint'].displayValue,'| TBT',a['total-blocking-time'].displayValue,'| CLS',a['cumulative-layout-shift'].displayValue);
for(const k of Object.keys(c)){if(k==='performance')continue;for(const ref of c[k].auditRefs){const x=a[ref.id];if(x.score!==null&&x.score<1&&x.scoreDisplayMode==='binary')console.log('   ✖',k,ref.id,'-',x.title)}}
" "$L/lauf-$n.json"
done
