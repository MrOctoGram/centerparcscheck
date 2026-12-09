#!/usr/bin/env python3
"""Fügt einen Tageslauf (raw/JJJJ-MM-TT.json) in prices.json ein.

Aufruf:  python3 tools/merge_prices.py raw/2026-12-10.json

Format des Tageslaufs (alle Preise in Euro, ganze Zahlen, ohne Kurtaxe):
{
  "date": "2026-12-10",
  "parks": {
    "kempervennen": {
      "ok": true,                      # false, wenn die Seite nicht geladen werden konnte
      "types": [
        {"name": "Comfort-Ferienhaus", "pers": 4, "rooms": 2, "m2": 59,
         "price": 403, "was": 475, "from": "2027-01-18", "to": "2027-01-22", "left": 3}
      ]
    }
  },
  "watch": [
    {"park": "kempervennen", "name": "Premium-Ferienhaus", "pers": 6, "rooms": 3,
     "arrive": "2027-01-18", "nights": 4, "price": 612}
  ],
  "details": {
    "kempervennen|Comfort-Ferienhaus|4|2": {
      "baths": 1, "beds": ["2 Einzelbetten", "2 Einzelbetten"],
      "living": ["Holzkamin", "Fernseher", "Sitzgelegenheit"],
      "kitchen": ["Geschirrspüler"], "table": null
    }
  }
}
Verlauf: pro Haustyp wird ein Eintrag nur angehängt, wenn sich Preis oder Termin
geändert hat; "seen" hält fest, wann der Typ zuletzt gesehen wurde.
"""
import json, os, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'prices.json')


def key(t):
    return f"{t['name']}|{int(t.get('pers') or 0)}|{int(t.get('rooms') or 0)}"


def num(v):
    try:
        return int(round(float(str(v).replace('.', '').replace(',', '.').replace('€', '').strip())))
    except Exception:
        return None


def main(path):
    raw = json.load(open(path, encoding='utf-8'))
    day = raw['date']
    datetime.date.fromisoformat(day)
    db = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {'parks': {}, 'watch': {}, 'details': {}, 'runs': []}
    added = 0
    for pid, pdata in (raw.get('parks') or {}).items():
        P = db['parks'].setdefault(pid, {'types': {}})
        P['ok'] = bool(pdata.get('ok', True)); P['checked'] = day
        if not pdata.get('ok', True):
            continue
        for t in pdata.get('types') or []:
            price = num(t.get('price'))
            if not t.get('name') or price is None:
                continue
            k = key(t)
            T = P['types'].setdefault(k, {'name': t['name'], 'pers': int(t.get('pers') or 0), 'rooms': int(t.get('rooms') or 0), 'h': []})
            if t.get('m2'): T['m2'] = num(t['m2'])
            T['seen'] = day
            T['left'] = t.get('left')
            entry = [day, price, num(t.get('was')), t.get('from'), t.get('to')]
            last = T['h'][-1] if T['h'] else None
            if not last or last[1] != price or last[3] != entry[3]:
                T['h'].append(entry); added += 1
    for w in raw.get('watch') or []:
        price = num(w.get('price'))
        if price is None or not w.get('park') or not w.get('arrive'):
            continue
        k = f"{w['park']}|{key(w)}|{w['arrive']}|{int(w.get('nights') or 4)}"
        W = db['watch'].setdefault(k, {'park': w['park'], 'name': w['name'], 'pers': int(w.get('pers') or 0), 'rooms': int(w.get('rooms') or 0), 'arrive': w['arrive'], 'nights': int(w.get('nights') or 4), 'h': []})
        W['seen'] = day
        if not W['h'] or W['h'][-1][1] != price:
            W['h'].append([day, price]); added += 1
    for k, d in (raw.get('details') or {}).items():
        db['details'][k] = d
    db['runs'] = (db.get('runs') or []) + [day]
    db['runs'] = sorted(set(db['runs']))[-400:]
    db['updated'] = day
    tmp = OUT + '.tmp'
    json.dump(db, open(tmp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    os.replace(tmp, OUT)
    ok = sum(1 for p in (raw.get('parks') or {}).values() if p.get('ok', True))
    print(f"{day}: {ok} Parks gelesen, {len(raw.get('watch') or [])} Wunschtermin-Preise, {added} neue Verlaufspunkte")


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Aufruf: python3 tools/merge_prices.py raw/JJJJ-MM-TT.json')
    main(sys.argv[1])
