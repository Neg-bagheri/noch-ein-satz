# Noch ein Satz

Ein Trainingstagebuch fürs Fitnessstudio als installierbare Web-App. Läuft offline, ohne Konto und ohne Server.

## Funktionen

- **Training mitschreiben:** Gewicht und Wiederholungen pro Satz, mit den Werten vom letzten Mal als Vorschlag
- **Pausentimer:** startet automatisch nach jedem Satz
- **Vergleich:** zeigt während des Trainings, wie viel im Vergleich zum letzten Mal bewegt wurde
- **Körperkarte:** welche Muskeln diese Woche trainiert wurden
- **Fortschritt:** Rekorde, Diagramme, Maße und Monatsrückblick
- **Trainingsplan:** vier Tage, frei bearbeitbar, mit Alternativen für besetzte Geräte
- **Kurzes Training:** drei Übungen in etwa 20 Minuten
- **Sicherung:** Daten als Datei speichern und wieder laden

## Technik

- HTML, CSS und JavaScript ohne Framework und ohne Build-Schritt
- Service Worker und Web App Manifest für Installation und Offline-Betrieb
- `localStorage` für die Daten
- Grafiken und Diagramme als SVG, direkt im Code erzeugt

## Datenschutz

Alle Einträge bleiben im Browser des Geräts. Es wird nichts an einen Server gesendet.

## Lokal starten

```bash
python3 -m http.server 8000
```

Danach `http://localhost:8000` im Browser öffnen.

## Installieren

- **iPhone:** Seite in Safari öffnen, Teilen, „Zum Home-Bildschirm“
- **Android:** Seite in Chrome öffnen, Menü, „App installieren“

## Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | Die gesamte App |
| `sw.js` | Offline-Speicher |
| `manifest.webmanifest` | Name, Farben und Symbole |
| `fonts/`, `fonts.css` | Schriften Baloo 2 und Outfit (SIL Open Font License) |

## Hinweis

Die App ersetzt keine medizinische Beratung oder Betreuung durch Fachpersonal.
