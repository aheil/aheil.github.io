---
name:  fam-board
title: fam-board
tools: raspberry-pi
featured: true
tabs:
  - title: Übersicht
    url: /projects/fam-board
  - title: Installation
    url: /projects/fam-board/install/
  - title: Hardware
    url: /projects/fam-board/hardware/
  - title: Benutzerhandbuch
    url: /projects/fam-board/docs/1.6/
    match: /projects/fam-board/docs/
image: /assets/img/famboard_dashboard.png
description: Touch-Familien-Dashboard für den Raspberry Pi mit Familienkalender, Stundenplänen, Aufgabenlisten, Belohnungen und Essensplan.
---

# fam-board

**fam-board** ist ein Touch-Familien-Dashboard für den Raspberry Pi. Es bündelt alles, was im Familienalltag wichtig ist, auf einem Display:

- gemeinsamer iCloud-Familienkalender sowie abonnierte ICS-Kalender (z. B. Schultermine)
- Stundenpläne der Kinder inkl. Erinnerung an das Schulessen
- Status-Anzeige, was jedes Familienmitglied gerade macht
- Aufgabenlisten mit Bildern, auch für Kinder, die noch nicht lesen können
- Punkte sammeln und Belohnungen einlösen
- Essensplan für Mittag- und Abendessen, mit Symbolen oder Fotos der Gerichte
- optionaler Bewegungssensor: Bildschirm in Standby oder Bildschirmschoner, wenn niemand im Raum ist
- optionaler Lüfter: nach Temperatur geregelt oder im Dauerbetrieb, mit Anzeige der Drehzahl
- Raspberry Pi über die Einstellungen sicher ausschalten

![fam-board Startseite](/assets/img/famboard_dashboard.png)

## Installation

Auf einem Raspberry Pi mit Raspberry Pi OS (64-bit, Trixie, mit Desktop):

```sh
curl -fsSL https://aheil.de/famboard/install.sh | bash
```

Anleitung: [fam-board installieren](/projects/fam-board/install/) – Hardware, SD-Karte, Installation, erste Schritte, Updates.

## Dokumentation

- [Installationsanleitung](/projects/fam-board/install/) – Hardware, SD-Karte, Installation, erste Schritte, Updates
- [Hardware anschließen](/projects/fam-board/hardware/) – Verkabelung von Lüfter und Bewegungssensor
- [Benutzerhandbuch Version 1.6](/projects/fam-board/docs/1.6/) – Bedienung im Alltag und Einrichtung durch die Eltern, mit Screenshots
- [Benutzerhandbuch Version 1.5](/projects/fam-board/docs/1.5/) – für Version 1.5 (ohne Lüfter und Ausschalten des Pi)
- [Benutzerhandbuch Version 1.4](/projects/fam-board/docs/1.4/) – für Version 1.4 (ohne Bewegungssensor)
- [Benutzerhandbuch Version 1.3](/projects/fam-board/docs/1.3/) – für Version 1.3 (ohne Fehler melden aus dem Board)
- [Benutzerhandbuch Version 1.0](/projects/fam-board/docs/1.0/) – für ältere Versionen (ohne Essensplan)
