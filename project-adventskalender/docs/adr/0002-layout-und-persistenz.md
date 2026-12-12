# 0002 - Gemischte, festgeschriebene Anordnung und Fortschritt im localStorage

## Status
Akzeptiert

## Kontext
Die Türchen sollen zufällig gemischt wirken (Beschluss aus Spec 1), aber über Reloads und
Spielverlauf hinweg stabil bleiben. Gleichzeitig muss Türchen 24 immer die größte Kachel haben,
unabhängig von der Mischung. Fortschritt und Anordnung sollen ohne Backend-Schreibzugriff erhalten
bleiben (Spec 2: „localStorage reicht“). Ein Reset darf die Anordnung nicht neu mischen.

## Entscheidung
- 24 feste **Slots** im Grid; Slot 0 ist die große Kachel und hält immer Türchen 24.
- Beim ersten Start werden die Tage 1–23 per Fisher-Yates auf die Slots 1–23 verteilt und zusammen
  mit dem Fortschritt unter `advent-calendar-state-v1` im **localStorage** gespeichert.
- Ein `reset` löscht nur die gelösten Tage und behält `slotDays` bei.
- Ungültige oder fehlende gespeicherte Daten führen zu einer sauberen Neugenerierung statt zu einem
  kaputten Zustand.

## Konsequenzen
Positiv: Anordnung wirkt wie ein echter Kalender, bleibt verlässlich, und Türchen 24 ist immer
prominent. Persistenz braucht kein Backend und funktioniert auch offline nach dem ersten Laden der
Aufgaben.

Negativ: Anordnung und Fortschritt stecken im selben Speicherformat; eine spätere Änderung des
Schemas braucht eine Migration oder – wie jetzt – eine Validierung mit Neugenerierung. Ein
geräteübergreifender Fortschritt ist bewusst nicht möglich (kein Accounts-Epic).
