# 0001 - Angular-Aufbau: Standalone Components, Signals, zonierte Change Detection

## Status
Akzeptiert

## Kontext
Der Stack ist Angular + TypeScript (Spec 1). Im Workshop-Repo gibt es kein Angular-Projekt; es
musste innerhalb von `project-adventskalender/` angelegt werden. Zur Wahl standen ein klassisches
NgModules-Setup, Standalone Components mit Signals oder ein zoneloses Setup. Das Scaffolding per
`npx @angular/cli new` war in dieser Umgebung blockiert, daher wurden die Projektdateien manuell
angelegt.

## Entscheidung
- **Standalone Components** ohne NgModules; Bootstrap über `bootstrapApplication` in `src/main.ts`.
- **Signals** für den Spielzustand (`GameStateService`) und abgeleitete Werte (`computed`), damit
  UI und Logik ohne manuelles Subscription-Management synchron bleiben.
- **Zonierte Change Detection** (`provideZoneChangeDetection`) statt zoneless: bewährt, wenige
  Überraschungen im Workshop, und die App ist klein genug, dass die Zoneneinteilung keine
  Performancefrage ist.
- **Builder:** `@angular/build:application` mit `ng serve` und `proxy.conf.json` auf den
  json-server. Keine UI-Library; das gesamte Styling ist eigenes SCSS.

## Konsequenzen
Positiv: klarer, moderner Angular-Aufbau, wenig Boilerplate, gut testbar. Der Zustand ist an einer
Stelle (Service) gebündelt.

Negativ: Wer nur NgModules kennt, muss Standalone Components und Signals lesen. In dieser Sandbox
hängt der One-Shot-Produktionsbuild (`ng build`) an einem esbuild-Deadlock — das betrifft den
Builder, nicht die App-Logik; `ng serve` und die Vitest-Suite laufen.
