---
title: "Handbrake: Streaming-Fehler 69-C00D10E0 auf der Xbox 360"
date: 2012-12-24 17:53:14
tags: ["how-to", "tools", "troubleshooting", "xbox"]
description: "Kürzlich begann ich, einige meiner alten Mediendateien mit Handbrake zu konvertieren, um sie über einen TwonkyMedia Server auf meine Xbox 360 zu streamen. Nachdem ich einige …"
---

Kürzlich begann ich, einige meiner alten Mediendateien mit [Handbrake](http://handbrake.fr/) zu konvertieren, um sie über einen [TwonkyMedia Server](http://www.twonkymedia.com/) auf meine Xbox 360 zu streamen. Nachdem ich einige Dateien konvertiert hatte, stellte ich fest, dass meine Xbox sie mit dem Statuscode 69-C00D10E0 nicht abspielt:

![Statuscode: 69-C00D10E0](/assets/img/blog/2012/12/2012-12-23-15.38.39.jpg)

Im Supportforum der Xbox gibt es [genau zu diesem Problem einen Eintrag](http://support.xbox.com/en-US/xbox-360/errors/error-code-69-c00d10e0), die Informationen dort sind aber nicht sehr hilfreich. Das steht dort (ehrlich gesagt genau das, was ich ohnehin schon vermutet hatte):

> Error code 69-c00D10E0 is preceded by the following message:
>
> Unplayable Content<br /> Status Code: 69-c00D10E0
>
> #### Problem
>
> If you’re seeing this message and error code, it means that the file is too large for streaming, the file may be corrupted, or the codec needed to play the file is missing.

Hilfreicher wäre eine Liste der unterstützten Video- und Audiocodecs, eine Liste nicht unterstützter Kombinationen oder Ähnliches. Also musste ich etwas tiefer graben und herausfinden, wie sich das Problem umgehen lässt.

**Das richtige Preset wählen**

Früher habe ich eine ältere Version von Handbrake verwendet, die ein eigenes Xbox-Preset bot. Version 0.9.8 hat ein solches Standard-Preset nicht mehr. Stattdessen kann man für die Wiedergabe mit der Xbox 360 **Normal oder High Profile** aus dem Bereich **Regular** wählen.

![Handbrake Presets](/assets/img/blog/2012/12/profile.png)

**Normal** sollte mit dem System Player der Xbox 360 gut funktionieren. Wer eine bessere Videoqualität möchte, wählt **High Profile**. Dabei ist standardmäßig die Option **Large file size** aktiviert, und genau das ist das Problem: Der System Player der Xbox 360 kann die gestreamte Datei nicht abspielen, weil Dateien mit dieser Option 64-Bit-Zeiger enthalten, die Dateigrößen über 4 GB erlauben. Damit kann der Player schlicht nicht umgehen. Deaktiviert diese Option also, um Dateien zu erzeugen, die mit dem System Player der Xbox 360 kompatibel sind.

![Lage file size disabled](/assets/img/blog/2012/12/lfz.png)

**Die richtige Reihenfolge der Tonspuren wählen**

Ein weiteres Problem des Xbox-360-Players: Man kann die abzuspielende Tonspur nicht auswählen. Ich habe mich eine ganze Weile gewundert, warum einige kodierte Videos mit der falschen Tonspur abgespielt wurden und man auf der Xbox – noch schlimmer – keine andere wählen kann.

Nach einigem Ausprobieren fand ich heraus, dass die Xbox die letzte Spur in der Liste der von Handbrake kodierten Tonspuren abspielt. Englische Muttersprachler, die ohnehin nur die englische Spur interessiert, haben das vielleicht gar nicht bemerkt.

![Audio Tracks order](/assets/img/blog/2012/12/lang.png)

Das Geheimnis beim Kodieren von Mediendateien mit Handbrake für die Xbox besteht also darin, die Tonspur, die der System Player abspielen soll, ganz unten in die Liste zu setzen.

Beachtet man diese beiden Einstellungen, erhält man einwandfrei streambare Mediendateien für den System Player der Xbox 360.
