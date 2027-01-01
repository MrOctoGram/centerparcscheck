#!/usr/bin/env python3
"""Schreibt alarm.json: welche beobachteten Termine beim letzten Preis-Check deutlich günstiger geworden sind.

Der Tom-Hub liest die Datei und schickt daraus eine Nachricht. Läuft von selbst, sobald sich prices.json ändert
(.github/workflows/alarm.yml). Je Park und Anreise zählt nur das günstigste Haus.
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MIN_EURO, MIN_ANTEIL = 30, 0.06


def alarm(db, tag):
    beste = {}
    for w in db.get('watch', {}).values():
        h = [x for x in w.get('h', []) if x[0] <= tag and x[1]]
        if len(h) < 2 or h[-1][0] != tag or w['arrive'] <= tag:
            continue
        alt, neu = h[-2][1], h[-1][1]
        if alt - neu < max(MIN_EURO, alt * MIN_ANTEIL):
            continue
        t = {'park': w['park'], 'haus': w['name'], 'anreise': w['arrive'], 'naechte': w['nights'], 'alt': alt, 'neu': neu, 'tief': neu <= min(x[1] for x in h)}
        k = (w['park'], w['arrive'])
        if k not in beste or neu < beste[k]['neu']:
            beste[k] = t
    return sorted(beste.values(), key=lambda t: (not t['tief'], t['neu'] - t['alt']))


def main():
    db = json.load(open(os.path.join(ROOT, 'prices.json'), encoding='utf-8'))
    namen = dict(re.findall(r"\{id:'([\w-]+)',n:'([^']+)'", open(os.path.join(ROOT, 'data.js'), encoding='utf-8').read()))
    liste = alarm(db, db['updated'])
    for t in liste:
        t['name'] = namen.get(t['park'], t['park'])
    with open(os.path.join(ROOT, 'alarm.json'), 'w', encoding='utf-8') as f:
        json.dump({'tag': db['updated'], 'anzahl': len(liste), 'treffer': liste[:8]}, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print(f"{db['updated']}: {len(liste)} Termine günstiger")


if __name__ == '__main__':
    main()
