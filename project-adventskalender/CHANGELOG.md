# Changelog

## [2026-12-12]

### Epic 2 — Datums-Logik, Mini-Games & Finale

- Datums-Freischaltung über `DATE_LOCK_ENABLED` (Standard: aus): bei Aktivierung öffnet jedes Türchen am eigenen Dezembertag, verpasste Tage sind der Reihe nach nachholbar, zukünftige bleiben verriegelt.
- Außerhalb des Dezembers zeigt der Kalender einen Hinweis, dass er am 1. Dezember öffnet.
- Neue Aufgabentypen: Texteingabe mit toleranter Prüfung (Groß/Klein, Umlaute, Satzzeichen, Artikel) und ein Reihenfolge-Mini-Game mit fairer Zeitgrenze.
- Fünf Türchen nutzen die neuen Typen (drei Text-, zwei Reihenfolge-Aufgaben).
- Großes weihnachtliches Finale nach Türchen 24: leuchtender Baum, Stern, fallende Kugeln, Sternenhimmel und „Frohe Weihnachten“.
- Ruhige Hintergrundmusik (synthetisiert, ohne Lizenzfragen) mit sichtbarem Musik-an/aus-Schalter; startet erst auf Klick.
- Browser-QA prüft jetzt den kompletten Durchlauf aller 24 Türchen inklusive Finale.


### Epic 1 — Kalender & Quiz-Kern

- Adventskalender mit 24 Türchen im unregelmäßigen Grid angelegt; Türchen 24 ist die größte Kachel.
- Türchen werden beim ersten Start zufällig gemischt und behalten ihre Position dauerhaft.
- Verriegelte, offene und gelöste Türchen sind klar unterscheidbar (Icon + Farbe + `aria-label`).
- Sequenzielle Freischaltung: erst nach Lösung von Türchen N wird N+1 spielbar.
- Multiple-Choice-Aufgaben mit weihnachtlichen Inhalten (Epic 2 ergänzt Text- und Reihenfolge-Aufgaben).
- Falsche Antwort bleibt ohne Konsequenz für den Fortschritt; richtige Antwort zeigt eine kleine Belohnung.
- Fortschritt bleibt nach dem Neuladen erhalten (localStorage).
- Reset-Button setzt den Fortschritt zurück und behält die gemischte Anordnung.
- Belohnungen eskalieren: ab Türchen 9 Konfetti im Dialog, ab Türchen 17 ein Vollbild-Konfettiregen; dazu ein weicher Erfolgs-Chime.
- Fortschrittsbalken im Kopfbereich füllt sich animiert.
- Das nächste spielbare Türchen hebt sich stärker ab (größerer Glow, „Jetzt öffnen“-Badge).
- Fragen und Hinweise sprachlich überarbeitet.
- Dezenter CSS-Schneefall im Vordergrund, festlich-warmes Karten-Design.
- Aufgaben liegen in `backend/db.json` und werden über den json-server geladen.
