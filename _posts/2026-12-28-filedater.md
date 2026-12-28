---
title: "FileDater: Datum und Status in den Dateinamen"
tags: ["windows", "macos", "filedater"]
description: "Ein kleines Tool für das Kontextmenü, das Dateien mit Datum und PUB oder DRF kennzeichnet" 
---

## tl;dr

Ich benenne meine Dateien nach einem festen Schema: Datum, Status, Name. Da mir das Tippen zu lästig war, gibt es jetzt [FileDater](https://github.com/aheil/filedater). Ein Rechtsklick unter Windows 11 oder macOS, und aus `Angebot.pdf` wird `2026-12-28-PUB-Angebot.pdf`.

## Hintergrund

`Konzept_final.docx`, `Konzept_final_v2.docx`, `Konzept_final_v2_neu.docx` - alles schon gesehen. Welche Version ist jetzt die richtige? 

Ich verwende deshalb ein festes Format:

- `2026-12-28-DRF-Konzept.docx` ist ein Entwurf (Draft)
- `2026-12-28-PUB-Konzept.docx` ist eine finale Version (Published)

Das Datum steht vorne und beginnt mit dem Jahr. Sortiert man nach Namen, stimmt damit automatisch auch die zeitliche Reihenfolge. Übernommen habe ich das Prinzip von meinem Doktorvater, bereits während meiner Diplomarbeit. Auch meine Bacheloranden ~~müssen~~ sollen sich daran halten. Es gibt nichts Schlimmeres, als am Ende des Semesters zehn `thesis.pdf` vorliegen zu haben. 

Vor allem die PUB-Variante nutze ich immer dann, wenn ich Dokumente per E-Mail verschicke. Sobald ein Dokument mein Postfach verlassen hat, gibt es mehrere Kopien davon. Steht im Dateinamen, von wann die Version ist und dass sie final ist, wissen beide Seiten, worüber gerade gesprochen wird. Und ich sehe auch später noch, welchen Stand ich eigentlich verschickt habe. Letztlich wird damit nur einem Shortcoming von Dateinamen (und -systemen) entgegengewirkt.

## Was FileDater macht

Das Datum jedes Mal von Hand zu tippen, ist nervig. FileDater ergänzt daher das Kontextmenü um zwei Einträge:

- *Rename as final (PUB)*
- *Rename as draft (DRF)*

Mehr macht das Tool nicht. Mehr soll es auch gar nicht machen. 

Vorher:

![Finder-Fenster mit den Dateien 2026-12-15-DRF-Konzept.docx, Angebot.pdf und Protokoll.docx](/assets/img/2026-12-28-filedater-vorher.png){:width="600"}

Nachher:

![Finder-Fenster mit den Dateien 2026-12-28-DRF-Protokoll.docx, 2026-12-28-PUB-Angebot.pdf und 2026-12-28-PUB-Konzept.docx](/assets/img/2026-12-28-filedater-nachher.png){:width="600"}

Interessant ist hier das Konzept: Das war vorher ein Entwurf vom 15. Dezember. FileDater erkennt das und ersetzt Datum und Status, statt einfach noch etwas davor zu schreiben. So wird aus einem Entwurf mit einem Klick die finale Version.

Zwei Dinge sollte man wissen:

- Verwendet wird immer das heutige Datum, nicht das Änderungsdatum der Datei.
- Die Datei wird umbenannt, nicht kopiert. Gibt es den neuen Namen schon, kommt eine Fehlermeldung. Überschrieben wird nichts.

## Installation

Adminrechte oder zusätzliche Software braucht es nicht.

### Windows 11

[FileDater-0.1.0.zip](https://github.com/aheil/filedater/releases/tag/v0.1.0) herunterladen, entpacken und im entpackten Ordner Folgendes ausführen:

```powershell
powershell -ExecutionPolicy Bypass -File install.ps1
```

Die Einträge finden sich nach einem Rechtsklick auf die Datei unter *Show more options*. Schneller geht es mit `Shift+F10`.

### macOS

Die Version für den Mac ist noch nicht im Release enthalten, daher hier direkt aus dem Repository:

```bash
git clone https://github.com/aheil/filedater.git
cd filedater
sh mac/install.sh
```

Danach stehen die Einträge im Finder nach einem Rechtsklick unter *Quick Actions*. Hier lassen sich auch mehrere Dateien auf einmal umbenennen. Fehlen die Einträge, müssen sie unter *System Settings → Keyboard → Keyboard Shortcuts → Services → Files and Folders* aktiviert werden. Dort kann man ihnen auch gleich ein Tastenkürzel geben.

## Fazit

Ein kleines Tool für ein kleines Problem, das mich aber jedes Mal genervt hat. Die Idee habe ich schon ewig mit mir herumgetragen, hatte aber nie die Geduld, sie umzusetzen. Der Code steht unter MIT-Lizenz auf [GitHub](https://github.com/aheil/filedater). Wie immer gilt: Fehler und Wünsche gerne als [Issue](https://github.com/aheil/filedater/issues).
