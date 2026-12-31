# Krimiabend: neue Versionen bauen

Achtung: Hier stehen alle Lösungen und Geheimnisse.

- `kern/`: gemeinsame Technik (Links, QR-Codes, Verbindung, Gastgeber, Abstimmung, Neustart, Grundgestaltung)
- `sechs/`: „Sechs Richtige“ für 3 Männer und 3 Frauen
- `zehn/`: „Kein Empfang“ für 5 Männer und 5 Frauen (ältere Bauart, bringt ihre Technik selbst mit)

Bauen: `python3 kern/bau.py sechs` schreibt `../sechs/index.html`.

## Neue Version
1. Ordner anlegen mit `logik.js` (Fälle mischen, immer genau eine Lösung), `story.js` (`GAME`, Rollen, Texte), `app.js` (Seiten, Runden, Auflösung) und `page.html` (Farben, Titelbild).
2. `sim.js` nach dem Vorbild von `sechs` schreiben und Fehler, Eindeutigkeit und Siegchancen prüfen.
3. Bauen, in `../index.html` eine Karte ergänzen und bei `ZIEL` die Spielerzahl eintragen.

Bereits verschickte Links bleiben gültig, solange `deal()` und die Reihenfolge der Rollen gleich bleiben.
