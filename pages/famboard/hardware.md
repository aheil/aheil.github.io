---
layout: page
title: fam-board Hardware anschließen
permalink: /projects/fam-board/hardware/
---

# fam-board Hardware anschließen

<small>[zurück zur Projektseite](/projects/fam-board) · [Installation](/projects/fam-board/install/) · [Benutzerhandbuch](/projects/fam-board/docs/1.5/)</small>

Lüfter und Bewegungssensor sind optional. Beide werden an die GPIO-Leiste des Raspberry Pi 4 gesteckt. Die Installation der Software beschreibt die [Installationsanleitung](https://aheil.de/projects/fam-board/install/).

> ⚠️ Den Pi vor dem Anschließen ausschalten und vom Strom trennen.

## Verkabelung

![Verkabelung von Lüfter und AM312-Bewegungssensor am Raspberry Pi 4](/assets/img/famboard/hardware/pi4_verdrahtung.png)

Pin 1 ist der Pin mit dem weißen Rahmen in der Ecke der Leiste.

| Gerät | Kabel | Pin am Pi |
|---|---|---|
| Lüfter (3-polig) | 5 V (rot) | Pin 4 |
| | GND (schwarz) | Pin 6 |
| | Drehzahlsignal (blau) | Pin 8 · GPIO14 |
| AM312-Bewegungssensor | 3,3 V (Vin) | Pin 17 |
| | GND | Pin 9 |
| | Signal | Pin 11 · GPIO17 |

Der Sensor bekommt seine 3,3 V hier von Pin 17 statt von Pin 1. Beide Pins liefern dieselbe Spannung. So kreuzen sich die Kabel nicht, und du kannst nach Belieben einen von beiden nehmen.

## Bewegungssensor (AM312)

- Den Sensor an **3,3 V**, nicht an 5 V anschließen.
- Die Belegung der Sensor-Pins unterscheidet sich je nach Modul. Vor dem Einschalten prüfen (Datenblatt oder Bild des Händlers).
- Den Sensor mit freier Sicht in den Raum anbringen, z. B. unter dem Display. Direkte Sonne, Heizungen und Lüftungsschlitze vermeiden, sie lösen Fehlalarme aus.
- Danach den Sensor in der Konfiguration einschalten, siehe Abschnitt **Bewegungssensor (optional)** in der [Installationsanleitung](https://aheil.de/projects/fam-board/install/). Unter **Einstellungen → Technik → Sensor testen** prüfst du, ob er Bewegung erkennt.

## Lüfter

- Der Lüfter läuft über 5 V an Pin 4 und GND an Pin 6.
- Das dritte Kabel ist ein Drehzahlsignal: Der Lüfter meldet darüber seine Drehzahl, schalten lässt er sich darüber nicht. Ein Lüfter mit 3 Kabeln wie der Noctua NF-A4x10 5V läuft deshalb immer.
