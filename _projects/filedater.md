---
name:  FileDater
title: FileDater
tools: [windows, macos, explorer, finder]
image: /assets/img/apps/filedater.svg
image_fit: contain
description: Setzt das heutige Datum und PUB oder DRF vor den Dateinamen, direkt aus dem Kontextmenü von Explorer und Finder.
---

# FileDater

**FileDater** ergänzt das Kontextmenü von Windows 11 und macOS um zwei Einträge, die das heutige Datum und einen Status vor den Dateinamen setzen.

{% include filedater-downloads.html %}

| Menüeintrag | aus `Angebot.pdf` wird |
| --- | --- |
| Rename as final (PUB) | `2026-12-28-PUB-Angebot.pdf` |
| Rename as draft (DRF) | `2026-12-28-DRF-Angebot.pdf` |

![Finder-Fenster mit umbenannten Dateien](/assets/img/2026-12-28-filedater-nachher.png){:width="600"}

Ein vorhandenes Präfix von FileDater wird ersetzt, so wird aus einem Entwurf die finale Version. Vorhandene Dateien werden nie überschrieben. Wie es dazu kam, steht im [Blog](/blog/filedater).

## Installation

Adminrechte oder zusätzliche Software sind nicht nötig. FileDater [herunterladen](#download), entpacken und im entpackten Ordner den passenden Befehl ausführen.

### macOS

```bash
sh mac/install.sh
```

Danach stehen die Einträge im Finder nach einem Rechtsklick unter *Schnellaktionen*, auch für mehrere Dateien auf einmal. Fehlen sie, lassen sie sich in den *Systemeinstellungen* unter *Tastatur → Tastaturkurzbefehle → Dienste → Dateien und Ordner* einschalten.

### Windows 11

```powershell
powershell -ExecutionPolicy Bypass -File install.ps1
```

Danach stehen die Einträge nach einem Rechtsklick unter *Weitere Optionen anzeigen* (`Shift+F10`).

## Deinstallation

Unter macOS `sh mac/uninstall.sh` ausführen, unter Windows `powershell -ExecutionPolicy Bypass -File uninstall.ps1`. Bereits umbenannte Dateien behalten ihre Namen.

Der Quellcode liegt auf [GitHub](https://github.com/aheil/filedater).
