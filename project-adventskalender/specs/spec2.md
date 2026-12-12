# Spec 2 — Adventskalender-Quiz (Runde 2)

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen
- **Quelle:** [`spec1.md`](spec1.md)

## Ausgangslage

Runde 1 hat Stack (Angular + TypeScript), Grid-Verhalten, Design-Richtung, Inhaltsqualität,
`speedclick`-Mechanik und den Belohnungscharakter entschieden. Offen blieben: die Docker-Bemerkung,
die Präzisierung von „das eine und dann das andere“, die Musikquelle, der Speicherort des Fortschritts,
der Umfang von Epic 3 sowie Details zu Reset, Datumslogik und Antwort-Normalisierung.

## Design-Tree dieser Runde

### Q1 — Stack-Feinschliff & Docker

**Frage:** War Docker gemeint? Angular-Setup-Details?

**Empfehlung des Agents:** Kein Docker; Angular mit Standalone Components, Signals, SCSS, ohne UI-Library;
`json-server` über npm.

**Antwort des Nutzers:** „Das war ein Missverständnis — kein Docker.“

**Ergebnis:** Kein Docker. Angular CLI + `json-server` lokal.

### Q2 — Präzisierung des Mini-Game-Umfangs

**Frage:** Pflicht-Typen zuerst und `shooter` als Stretch, oder beide `speedclick`-Varianten?

**Empfehlung des Agents:** Pflicht-Typen zuerst, `shooter` später als Stretch.

**Antwort des Nutzers:** „Kannst du frei wählen, ist mir eigentlich egal, können wir im Nachgang
immer noch ändern.“

**Ergebnis:** Der Agent entscheidet: Pflicht-Typen zuerst, `shooter` bleibt optionaler Stretch nach Epic 2.
Änderungen sind jederzeit möglich.

### Q3 — Musik

**Frage:** CC0-Datei, generierter Klang oder keine Musik?

**Empfehlung des Agents:** CC0-Datei mit Web-Audio-Fallback, Mute-Toggle, Start nach Interaktion, initial aus.

**Antwort des Nutzers:** „Deine a mit b als Fallback klingt gut.“

**Ergebnis:** Ruhiger CC0/Public-Domain-Track als lokale Datei mit Quellenangabe in `CREDITS.md`;
Wiedergabe erst nach Nutzer-Interaktion, Mute-Toggle sichtbar, initial stumm. Falls kein geeigneter
Download möglich ist, wird ein dezenter Klang per Web Audio API erzeugt.

### Q4 — Persistenz

**Frage:** `localStorage` oder zusätzlich `json-server`-Schreibzugriffe?

**Empfehlung des Agents:** `localStorage` für Fortschritt, `json-server` nur lesend für Aufgaben.

**Antwort des Nutzers:** „localStorage reicht.“

**Ergebnis:** Fortschritt ausschließlich im `localStorage`; `json-server` liefert nur die Aufgaben.

### Q5 — Epic 3 (Accounts/Profile)

**Frage:** Bauen oder weglassen?

**Empfehlung des Agents:** Weglassen, als „nicht im Scope“ dokumentieren.

**Antwort des Nutzers:** „Weglassen, brauchen wir nicht.“

**Ergebnis:** Epic 3 entfällt. Kein Profil-/Account-Code.

### Q6 — Reset-Verhalten

**Frage:** Gemischte Anordnung beim Reset behalten oder neu mischen?

**Empfehlung des Agents:** Anordnung behalten, nur Fortschritt zurücksetzen, mit Bestätigungsdialog.

**Antwort des Nutzers:** Ja.

**Ergebnis:** Reset löscht Fortschritt und Lösungen, behält die einmalige Zufallsanordnung; Bestätigung
vor dem Zurücksetzen.

### Q7 — Datumslogik

**Frage:** Jahr/Monat-Tag, Systemzeit, Verhalten außerhalb des Dezembers?

**Empfehlung des Agents:** Nur Monat/Tag zählen, lokale Systemuhr, außerhalb des 1.–24. Dezembers alle
Türchen verriegelt mit Hinweis.

**Antwort des Nutzers:** „Wie beschrieben.“

**Ergebnis:** `DATE_LOCK_ENABLED` als Konstante (Standard `false`); bei `true` zählen nur Monat/Tag,
„heute“ kommt von der lokalen Uhr, Nachhol-Logik wie im Plan, außerhalb des Dezembers alles verriegelt
mit freundlichem Hinweis.

### Q8 — Antwort-Normalisierung (`text`)

**Frage:** Wie tolerant vergleichen?

**Empfehlung des Agents:** Kleinschreibung, Trimmen, Satzzeichen ignorieren, Umlaut-Varianten,
führende Artikel ignorieren.

**Antwort des Nutzers:** „Tolerant.“

**Ergebnis:** Vergleich normalisiert Kleinschreibung, Leerraum, Satzzeichen, `ä/ae`, `ö/oe`, `ü/ue`,
`ß/ss` und führende Artikel.

## Beschlüsse

1. **Kein Docker.** Angular CLI + `json-server` (npm) lokal.
2. **Angular + TypeScript**, Standalone Components, Signals, SCSS, keine UI-Library.
3. **Mini-Games:** Pflicht-Typen (`mc`, `text`, `speedclick`) zuerst; `shooter` nur als optionaler Stretch.
4. **Musik:** CC0/Public-Domain-Track, `CREDITS.md`, Mute-Toggle, Start nach Interaktion, initial stumm;
   Web-Audio-Fallback bei fehlendem Download.
5. **Persistenz:** `localStorage`; `json-server` nur lesend.
6. **Epic 3 entfällt** (kein Account-/Profil-Umfang).
7. **Reset** behält die Zufallsanordnung und löscht nur den Fortschritt, mit Bestätigung.
8. **Datumslogik** wie in Spec 1/Runde 2 beschrieben; Standard deaktiviert.
9. **`text`-Vergleich** tolerant normalisiert.

## Frontier / Nächste Runde

**Leer.** Alle Design-Entscheidungen sind getroffen. Verbleibende Punkte sind Umsetzungsdetails
(genaue Grid-Anordnung, konkrete Frageninhalte, Zeiten der Mini-Games, Finale-Choreografie), die
während `/implement-spec` autonom entschieden und bei Bedarf als ADR dokumentiert werden.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| ---- | ------ | ------ |
| 1 | Stack, Grid, Design, Inhalte, `speedclick`, Belohnungen | Antworten eingearbeitet |
| 2 | Docker, Mini-Game-Umfang, Musik, Persistenz, Epic 3, Reset, Datumslogik, Normalisierung | Abgeschlossen |
