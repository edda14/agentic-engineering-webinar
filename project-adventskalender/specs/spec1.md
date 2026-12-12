# Spec 1 — Adventskalender-Quiz (Runde 1)

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** [`projektbeschreibung/adventskalender-plan.md`](../../projektbeschreibung/adventskalender-plan.md)

## Ausgangslage

Der Workshop-Plan beschreibt einen digitalen Adventskalender mit 24 Türchen, sequenzieller
Freischaltung, Persistenz, optionaler Datumslogik und einem großen Finale am 24. Offen waren
Stack, Grid-Anordnung, Design, Umfang der Mini-Games, Form der Belohnungen, Qualität der Inhalte
und die konkrete `speedclick`-Mechanik. Diese Runde klärt sie.

## Design-Tree dieser Runde

### Q1 — Stack

**Frage:** Welcher Stack? Repo liefert `json-server` + `backend/db.json`; alternativ Vite/TS, Angular, Django.

**Empfehlung des Agents:** Vanilla HTML/CSS/JS + json-server.

**Antwort des Nutzers:** HTML/CSS + **TypeScript/Angular**. Zusätzlich erwähnt: Docker kennt der Nutzer
noch nicht, wäre aber bereit, es zu machen.

**Ergebnis:** Angular + TypeScript, gerendert mit HTML/CSS. Der Docker-Punkt war nicht Teil der Frage
und wird in Runde 2 geklärt (Empfehlung: kein Docker nötig).

### Q2 — Anordnung der Türchen

**Frage:** Zufällig gemischt oder 1–24? Falls gemischt: fix pro Spielstand oder pro Reload?

**Empfehlung des Agents:** Gemischt, fix pro Spielstand.

**Antwort des Nutzers:** Zufällig gemischt; **einmal gemischt und danach unveränderlich** — nicht beim
Öffnen und nicht im Nachhinein neu gemischt.

**Ergebnis:** Einmalige Zufallsanordnung, stabil über Reloads und Spielverlauf hinweg.

### Q3 — Design-Richtung

**Frage:** Festlich-warm, schlicht-modern oder verspielt-illustrativ?

**Empfehlung des Agents:** Festlich-warm, reduziert.

**Antwort des Nutzers:** Klassisch festlich-warm, **klare Karten, minimalistisch**, wenig Emojis,
nicht kindlich, dezente Deko, **leichter Schneefall im Vordergrund** und **ruhige, öffentlich
nutzbare Hintergrundmusik**.

**Ergebnis:** Festlich-warmes, minimalistisches Karten-Design mit dezenter Deko und leichtem
Schneefall. Musik ist Teil des Zielbilds; Quelle/Lizenz und Bedienung werden in Runde 2 geklärt.

### Q4 — Mini-Game-Umfang

**Frage:** `shooter` mit aufnehmen oder nur Pflicht-Typen? Falls `shooter`: ein oder mehrere Türchen?

**Empfehlung des Agents:** Pflicht-Typen zuerst, `shooter` als Stretch in einem Türchen.

**Antwort des Nutzers:** „Wir können ja mal das eine ausprobieren und dann das andere.“

**Ergebnis:** Offen, welche beiden Dinge gemeint sind (beide `speedclick`-Varianten oder
Pflicht-Typen vs. `shooter`). Wird in Runde 2 präzisiert.

### Q5 — Kleine Belohnung pro Türchen

**Frage:** Text/Emoji, animiert? Individuell oder gleich? Overlay, Toast oder im Türchen?

**Empfehlung des Agents:** Individuell je Türchen, Overlay mit kurzem CSS-Effekt, `aria-live`.

**Antwort des Nutzers:** Darf ruhig **ein bisschen Dopamin ausschütten**, aber nicht übertrieben —
im Rahmen der Design-Regeln aus Q3.

**Ergebnis:** Kurze, dosierte Erfolgs-Effekte (Animation/Glitzer) im festlich-minimalistischen Stil;
kein überladenes Konfetti-Framework.

### Q6 — Inhalte der 24 Aufgaben

**Frage:** Platzhalter oder echte, plausible deutschsprachige Weihnachtsinhalte?

**Empfehlung des Agents:** Echte, plausible Inhalte.

**Antwort des Nutzers:** Echte Inhalte für alle 24 Türchen.

**Ergebnis:** Alle 24 Aufgaben mit echten Inhalten (Weihnachtswissen, Brauchtum, Lieder, Filme),
sinnvollen richtigen Antworten und individuellen Belohnungstexten.

### Q7 — `speedclick`-Mechanik

**Frage:** Reihenfolge-Variante oder Schnell-Klicken mit Zeitlimit? Wie viele Türchen?

**Empfehlung des Agents:** Reihenfolge-Variante, zwei Türchen, großzügiges Zeitlimit.

**Antwort des Nutzers:** Ja.

**Ergebnis:** `speedclick` als Reihenfolge-Aufgabe in zwei Türchen mit fair bemessenem Zeitlimit.

## Beschlüsse

1. **Stack:** Angular + TypeScript (HTML/CSS/SCSS). Der Repo-`json-server` bleibt als mögliche
   Datenquelle im Blick; finale Backend-Nutzung in Runde 2.
2. **Grid:** Zufällig gemischte Nummern, einmalig fixiert, über die gesamte Spiel-Lebensdauer stabil.
3. **Design:** Klassisch festlich-warme, minimalistische Karten mit dezenter Deko, wenig Emojis,
   leichtem Schneefall im Vordergrund; ruhige, frei nutzbare Hintergrundmusik gewünscht.
4. **Inhalte:** Echte Inhalte und Belohnungen für alle 24 Türchen.
5. **`speedclick`:** Reihenfolge-Variante, zwei Türchen, großzügiges Zeitlimit.
6. **Belohnungen:** Dosierte, zum Design passende Erfolgseffekte statt ausufernder Konfetti-Party.

## Frontier / Nächste Runde

- **Docker-Bemerkung:** War Docker wirklich gemeint? (Empfehlung: nein, nicht nötig.)
- **Q4-Präzisierung:** beide `speedclick`-Varianten ausprobieren oder Pflicht-Typen vs. `shooter`?
- **Musik:** Quelle/Lizenz (CC0/Public Domain), Startverhalten (Autoplay), Mute/Bedienelement,
  separate Datei oder generierter Klang?
- **Persistenz:** `localStorage` oder zusätzlich `json-server`?
- **Epic 3 (Accounts):** umsetzen oder streichen?
- **Reset:** Fortschritt löschen, aber gemischte Anordnung beibehalten?
- **Datumslogik:** Umgang mit Jahre/„heute“, Verhalten außerhalb des 1.–24. Dezember.
- **`text`-Normalisierung:** Groß/Klein, Leerzeichen, Umlaute, Satzzeichen, Artikel.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| ---- | ------ | ------ |
| 1 | Stack, Grid, Design, Inhalte, `speedclick`, Belohnungen | Antworten eingearbeitet |
