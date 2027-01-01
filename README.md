# Center Parcs Check

Welcher Center Parcs passt am besten zu unserer Gruppe? Vergleich aller 28 Center Parcs (NL, BE, DE, FR, DK) nach Wildwasserbahn, Aqua Mundo, Häusern für 6 Personen, Entfernung ab Leverkusen, Preis und Essen für Vegetarier – mit einstellbarer Gewichtung.

Enthält Rangliste, Direktvergleich, Steckbriefe mit Restaurants, Video- und Buchungslinks, Kostenrechner und Ferienkalender 2027 (NRW, NL, Flandern).

Dateien: `index.html` (Seite), `data.js` (alle Parkdaten, Ferien), `app.js` (Logik). Kein Build-Schritt, läuft direkt über GitHub Pages.

Eigene Fotos: `img/<park-id>.jpg` ablegen (z. B. `img/kempervennen.jpg`), dann ersetzt das Foto die Illustration.

Preise sind Schätzungen (Stand Dezember 2026), keine Live-Preise.


## Modi

Die Seite ist wie eine App aufgebaut: unten die Ansichten Start, Parks, Vergleich, Preise und Planen, jeder Park hat eine eigene Detailseite (`#park/<id>`) mit Reitern. Oben rechts öffnen Profil-Knopf und Zahnrad die Einstellungen.

In den Einstellungen wählt ihr ein Reiseprofil. Vorhanden sind „Pen-&-Paper-Gruppe“ und „Zu zweit“; über „Einstellen“ lassen sich Profile ändern und neue anlegen. Ein Profil legt fest: Personen, Schlafzimmer, Vegetarier, Reisezeit, maximale Fahrzeit und ob nur Parks mit Wildwasserbahn zählen. Die Gewichtung wird pro Profil gespeichert. Das Profil steuert die Rangliste, den Kostenrechner und die freien Zeiten im Kalender. Profile liegen im Browser (localStorage) und gelten nur auf dem jeweiligen Gerät.

## Täglicher Preis-Check

Ein geplanter Lauf liest jeden Morgen bei Center Parcs die Preise und schreibt sie in `prices.json`. Die Website zeigt daraus:

- pro Park alle Haustypen mit Personen, Schlafzimmern, m², Bädern, Esstisch (falls in der Ausstattung genannt) und dem günstigsten freien Termin samt Verlauf,
- für die Parks aus `watch.json` den Preis jedes Anreise-Sonntags (Sonntag bis Freitag, 5 Nächte) und dessen Entwicklung als Diagramm.
- im Ferienkalender: jedes freie Fenster lässt sich antippen und zeigt die beobachteten Parks mit allen gelesenen Ferienhausvarianten und dem Preis je Anreisetag im Fenster. Passende Häuser (laut Profil) sind hervorgehoben; „Alle Varianten“ zeigt auch die übrigen.

`tools/watch_calendar.js` liest seit Januar 2027 den Kalender jeder Ferienhausvariante (ab `persons` Personen) mit, die ihm auf den Detailseiten begegnet. Center Parcs zeigt dort je Park aber nur wenige verschiedene Häuser, deshalb sind es meist zwei bis drei Varianten pro Park.

Der Lauf öffnet nur normale Parkseiten ohne Such-Parameter (so erlaubt es die robots.txt von Center Parcs) und bucht nichts. `tools/merge_prices.py` fügt einen Tageslauf (`raw/JJJJ-MM-TT.json`, nicht im Repo) in `prices.json` ein; das Format steht oben in der Datei. Welche Parks beobachtet werden, steht in `watch.json`.

## Preisalarm
Ändert sich `prices.json`, schreibt `tools/alarm.py` die deutlich günstiger gewordenen Termine nach `alarm.json` (mindestens 30 € und 6 %, je Park und Anreise nur das günstigste Haus). Der Tom-Hub liest die Datei stündlich und schickt daraus eine Nachricht.
