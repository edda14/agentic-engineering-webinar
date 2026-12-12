# 0003 - Hintergrundmusik per Web Audio statt CC0-Datei

## Status
Akzeptiert

## Kontext
Spec 1/2 wünschen ruhige, öffentlich nutzbare Hintergrundmusik. Die bevorzugte Variante war
ein CC0/Public-Domain-Track als lokale Audiodatei mit Quellenangabe, mit generiertem Klang als
Fallback. Ein geeigneter Download war in der Workshop-Umgebung nicht verlässlich verfügbar, und
eine fremde Audiodatei ohne geprüfte Lizenz ins Repository zu legen wäre riskant.

## Entscheidung
Die Musik wird mit der **Web Audio API erzeugt**: langsame Akkordflächen (C-Dur, a-Moll, F-Dur,
G-Dur) plus vereinzelte Glockentöne, leise gemischt. Ein Mute-Toggle im Kopfbereich startet und
stoppt die Wiedergabe; sie beginnt erst nach einem Klick (Autoplay-Regel der Browser) und ist
initial aus.

## Konsequenzen
Positiv: keine Lizenzfragen, keine zusätzliche Datei, kein Netzwerkbedarf, volle Kontrolle über
Lautstärke und Stimmung. Der Toggle ist barrierefrei beschriftet und respektiert die Erwartung,
dass Ton nicht ungefragt startet.

Negativ: Der Klang ist bewusst schlicht und erreicht nicht die Klangfülle einer produzierten
Aufnahme. Wenn später ein geprüfter CC0-Track vorliegt, kann er die Synthese ersetzen, ohne dass
die Bedienlogik sich ändert.
