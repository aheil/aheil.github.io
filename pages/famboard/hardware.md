---
layout: page
title: fam-board Hardware anschließen
permalink: /projects/fam-board/hardware/
---

# fam-board Hardware anschließen

<small>[zurück zur Projektseite](/projects/fam-board) · [Installation](/projects/fam-board/install/) · [Benutzerhandbuch](/projects/fam-board/docs/1.6/)</small>

> ⚠️ **Haftungsausschluss: Nachbau auf eigene Verantwortung**
>
> - Arbeiten an der Elektronik machst du **auf eigene Gefahr und eigene Verantwortung**. Für Schäden an Geräten, Sachen oder Personen wird keine Haftung übernommen.
> - Diese Anleitung ist privat entstanden und **kann Fehler enthalten**. Es gibt keine Gewähr, dass sie richtig und vollständig ist oder zu deinen Bauteilen passt. Prüfe alle Angaben selbst, zum Beispiel mit den Datenblättern der Hersteller.
> - Schließe nur dann etwas an, **wenn du weißt, was du tust**. Falsch verbundene Kabel können den Raspberry Pi und angeschlossene Geräte zerstören oder einen Brand verursachen. Im Zweifel lass es bleiben oder hol dir fachkundige Hilfe.

Lüfter und Bewegungssensor sind optional. Beide werden an die GPIO-Leiste des Raspberry Pi 4 gesteckt. Die Installation der Software beschreibt die [Installationsanleitung](https://aheil.de/projects/fam-board/install/).

> ⚠️ Den Pi vor dem Anschließen herunterfahren und vom Strom trennen. Erst wieder einstecken, wenn alle Kabel geprüft sind.

## Was möchtest du anschließen? {#was-möchtest-du-anschließen}

| Gerät | Anleitung |
|---|---|
| Bewegungssensor und Lüfter mit 3 Kabeln | [Übersicht 1](#uebersicht-1-bewegungssensor-und-lüfter-mit-3-kabeln) |
| Bewegungssensor und regelbarer Lüfter mit 4 Kabeln | [Übersicht 2](#uebersicht-2-bewegungssensor-und-regelbarer-lüfter-mit-4-kabeln) |
| nur der Bewegungssensor | [Bewegungssensor](#bewegungssensor-am312) |
| nur der Lüfter mit 3 Kabeln | [Lüfter mit 3 Kabeln](#lüfter-mit-3-kabeln) |
| nur der regelbare Lüfter mit 4 Kabeln | [Lüfter mit 4 Kabeln](#lüfter-mit-4-kabeln-pwm-regelbar) |

In allen Bildern ist Pin 1 der Pin mit dem weißen Rahmen in der Ecke der Leiste. „Pin“ meint immer die Position auf der Leiste, nicht die GPIO-Nummer.

## Übersicht 1: Bewegungssensor und Lüfter mit 3 Kabeln {#uebersicht-1-bewegungssensor-und-lüfter-mit-3-kabeln}

![Verkabelung von 3-poligem Lüfter und AM312-Bewegungssensor am Raspberry Pi 4](/assets/img/famboard/hardware/am312-3pin-fan.svg)

| Gerät | Kabel | Pin am Pi |
|---|---|---|
| AM312-Bewegungssensor | 3,3 V (Vin) | Pin 17 |
| | GND | Pin 9 |
| | Signal | Pin 11 · GPIO17 |
| Lüfter (3-polig) | GND (schwarz) | Pin 6 |
| | +5 V (rot) | Pin 4 |
| | Drehzahlsignal (gelb), optional | Pin 16 · GPIO23 |

## Übersicht 2: Bewegungssensor und regelbarer Lüfter mit 4 Kabeln {#uebersicht-2-bewegungssensor-und-regelbarer-lüfter-mit-4-kabeln}

![Verkabelung von AM312-Bewegungssensor und PWM-Lüfter mit Pegelwandler am Raspberry Pi 4](/assets/img/famboard/hardware/am312-pwm-fan.svg)

| Gerät | Anschluss | Wohin |
|---|---|---|
| AM312-Bewegungssensor | 3,3 V (Vin) | Pin 17 |
| | GND | Pin 9 |
| | Signal | Pin 11 · GPIO17 |
| Lüfter (4-polig) | GND (schwarz) | Pin 6 |
| | +5 V (gelb) | Pin 4 |
| | Drehzahlsignal (grün) | Pin 16 · GPIO23 |
| | Regelung/PWM (blau) | HV1 am Pegelwandler |
| Pegelwandler (BSS138) | LV | Pin 1 (3,3 V) |
| | HV | Pin 2 (5 V) |
| | GND | Pin 14 |
| | LV1 | Pin 12 · GPIO18 |

Der Pegelwandler braucht Pin 1. Der Bewegungssensor bekommt seine 3,3 V deshalb von **Pin 17**. Beide Pins liefern dieselbe Spannung.

## Bewegungssensor (AM312) {#bewegungssensor-am312}

| Anschluss | Pin am Pi |
|---|---|
| 3,3 V (Vin) | Pin 17 (ohne Pegelwandler auch Pin 1) |
| GND | Pin 9 |
| Signal | Pin 11 · GPIO17 |

- Den Sensor an **3,3 V**, nicht an 5 V anschließen.
- Die Belegung der Sensor-Pins unterscheidet sich je nach Modul. Vor dem Einschalten prüfen (Datenblatt oder Bild des Händlers).
- Den Sensor mit freier Sicht in den Raum anbringen, z. B. unter dem Display. Direkte Sonne, Heizungen und Lüftungsschlitze vermeiden, sie lösen Fehlalarme aus.
- Danach den Sensor in der Konfiguration einschalten, siehe Abschnitt **Bewegungssensor (optional)** in der [Installationsanleitung](https://aheil.de/projects/fam-board/install/). Unter **Einstellungen → Technik → Sensor testen** prüfst du, ob er Bewegung erkennt.

## Lüfter {#lüfter}

Zwei Lüfter von Noctua werden unterstützt:

| | NF-A4x10 5V | NF-A4x10 5V PWM |
|---|---|---|
| Kabel | 3 | 4 |
| Geschwindigkeit | läuft immer mit voller Drehzahl | nach Temperatur geregelt, steht bei kühlem Pi still |
| Zusätzlich nötig | nichts | Pegelwandler mit BSS138 |

> ⚠️ **Gelb bedeutet bei den beiden Lüftern etwas anderes:** beim 3-poligen das Drehzahlsignal, beim 4-poligen +5 V. Nach der Tabelle zum eigenen Lüfter anschließen.

### Lüfter mit 3 Kabeln {#lüfter-mit-3-kabeln}

![Anschluss des 3-poligen Lüfters am Raspberry Pi 4](/assets/img/famboard/hardware/nf-a4x10-3pin-fan.de.svg)

Das Bild zeigt die Kabelfarben von Noctua. Der Lüfter wird direkt an den Pi gesteckt.

| Kabel (Noctua) | Funktion | Pin am Pi |
|---|---|---|
| Schwarz | GND | Pin 6 |
| Rot | +5 V | Pin 4 |
| Gelb | Drehzahlsignal | Pin 16 · GPIO23 |

- Über das Drehzahlsignal meldet der Lüfter nur seine Drehzahl, regeln lässt er sich darüber nicht.
- Das Drehzahlsignal ist optional. Wer es nicht nutzt, lässt das Kabel frei und isoliert das Ende.
- In einer früheren Fassung dieser Anleitung lag das Drehzahlsignal auf Pin 8. Bitte auf **Pin 16** umstecken.

### Lüfter mit 4 Kabeln (PWM, regelbar) {#lüfter-mit-4-kabeln-pwm-regelbar}

Das blaue Kabel regelt die Geschwindigkeit. Es führt mehr als die 3,3 V, die der Pi verträgt, deshalb gehört ein Pegelwandler dazwischen.

> ⚠️ **Das blaue Kabel nie direkt an den Pi anschließen.** Das kann den Pi beschädigen.

![Anschluss des PWM-Lüfters über einen BSS138-Pegelwandler](/assets/img/famboard/hardware/nf-a4x10-pwm-level-shifter.de.svg)

Das Bild zeigt links den Pi, in der Mitte den Pegelwandler und rechts den Lüfter. Schilder mit gleichem Text (3,3 V, 5 V, GND) gehören zusammen. Mit „frei“ markierte Anschlüsse bleiben unbenutzt.

| Kabel (Noctua) | Funktion | Anschluss |
|---|---|---|
| Schwarz | GND | Pin 6 |
| Gelb | +5 V | Pin 4 |
| Grün | Drehzahlsignal | Pin 16 · GPIO23 |
| Blau | Regelung (PWM) | HV1 am Pegelwandler |

| Pegelwandler | Pin am Pi |
|---|---|
| LV | Pin 1 (3,3 V) |
| HV | Pin 2 (5 V) |
| GND | Pin 14 |
| LV1 | Pin 12 · GPIO18 |

- Passend ist ein Modul mit **BSS138** für 3,3 V und 5 V, am einfachsten mit bereits verlöteten Stiftleisten. Module mit TXB0108 oder TXS0108 eignen sich nicht.
- Nach der Beschriftung auf dem Modul anschließen, die Reihenfolge kann vom Bild abweichen.

**Vor dem ersten Einschalten prüfen**

Pin 1 und Pin 2 liegen direkt nebeneinander. Sind LV und HV vertauscht, bekommt der Pi 5 V. Am Lüfter merkst du das nicht, er läuft trotzdem. Wer ein Multimeter hat, misst deshalb einmal nach:

1. LV1 noch **nicht** mit Pin 12 verbinden, das Kabelende isolieren.
2. Pi einstecken. Der Lüfter läuft mit voller Drehzahl.
3. Gleichspannung zwischen LV1 und GND messen. Richtig sind etwa 3,3 V, nicht mehr als an LV.
4. Pi herunterfahren, Stecker ziehen, LV1 mit Pin 12 verbinden.

### Lüfter einschalten {#lüfter-einschalten}

Nach dem Anschließen den Lüfter in der Konfiguration eintragen, siehe Abschnitt **Lüfter (optional)** in der [Installationsanleitung](https://aheil.de/projects/fam-board/install/). Beim regelbaren Lüfter ist danach ein Neustart nötig.

Unter **Einstellungen → Technik** siehst du dann Temperatur und Drehzahl. So verhält sich der regelbare Lüfter:

- Beim Einschalten läuft er kurz voll, danach regelt er sich selbst.
- Unter 50 °C steht er still. Das ist normal.
- Ohne eingerichtete Regelung läuft er immer mit voller Drehzahl.
- Nach dem Herunterfahren läuft er voll, bis du den Stecker ziehst.
