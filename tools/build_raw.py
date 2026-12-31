#!/usr/bin/env python3
"""Baut raw/JJJJ-MM-TT.json aus den Ausgaben von scrape_parks.js (A) und watch_calendar.js (B).
Aufruf: python3 tools/build_raw.py JJJJ-MM-TT a.json b.json"""
import json, os, sys
day, a, b = sys.argv[1:4]
A = json.load(open(a, encoding='utf-8'))
B = json.load(open(b, encoding='utf-8')) if os.path.exists(b) else {'watch': []}
watch = [{k: v for k, v in w.items() if k != 'mode'} for w in B.get('watch', [])]
os.makedirs('raw', exist_ok=True)
out = f'raw/{day}.json'
json.dump({'date': day, 'parks': A['parks'], 'watch': watch, 'details': A.get('details', {})},
          open(out, 'w', encoding='utf-8'), ensure_ascii=False)
print(out, len(A['parks']), 'Parks,', len(watch), 'Anreisepreise,', len(A.get('details', {})), 'details')
