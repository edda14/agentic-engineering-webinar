# Changelog

## [2026-12-12]

### Epic 1 — Kalender & Quiz-Kern

- Adventskalender mit 24 Türchen im unregelmäßigen Grid angelegt; Türchen 24 ist die größte Kachel.
- Türchen werden beim ersten Start zufällig gemischt und behalten ihre Position dauerhaft.
- Verriegelte, offene und gelöste Türchen sind klar unterscheidbar (Icon + Farbe + `aria-label`).
- Sequenzielle Freischaltung: erst nach Lösung von Türchen N wird N+1 spielbar.
- Multiple-Choice-Aufgaben mit weihnachtlichen Inhalten für alle 24 Türchen.
- Falsche Antwort bleibt ohne Konsequenz für den Fortschritt; richtige Antwort zeigt eine kleine Belohnung.
- Fortschritt bleibt nach dem Neuladen erhalten (localStorage).
- Reset-Button setzt den Fortschritt zurück und behält die gemischte Anordnung.
- Belohnungen eskalieren: ab Türchen 9 Konfetti im Dialog, ab Türchen 17 ein Vollbild-Konfettiregen; dazu ein weicher Erfolgs-Chime.
- Fortschrittsbalken im Kopfbereich füllt sich animiert.
- Das nächste spielbare Türchen hebt sich stärker ab (größerer Glow, „Jetzt öffnen“-Badge).
- Fragen und Hinweise sprachlich überarbeitet.
- Dezenter CSS-Schneefall im Vordergrund, festlich-warmes Karten-Design.
- Aufgaben liegen in `backend/db.json` und werden über den json-server geladen.
