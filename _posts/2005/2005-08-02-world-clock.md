---
title: "World Clock"
date: 2005-08-02 21:03:18
tags: ["hacks"]
description: "Heute habe ich ein paar Minuten investiert, um meinen Desktop aufzuwerten. Ich habe AveDesk 1.2 und das World Clock v0.2.0 Docklet installiert. Einfach die gezippte Datei in …"
---

Heute habe ich ein paar Minuten investiert, um meinen Desktop aufzuwerten. Ich habe [AveDesk 1.2](http://www.dockex.com/?pageId=docks) und das [World Clock v0.2.0 Docklet](http://www.dockex.com/index.php?pageId=docklets&dkview=81) installiert. Einfach die gezippte Datei in *.aveinst* umbenennen und doppelklicken. Außerdem sollte vorher [SysStats](http://www.dockex.com/index.php?pageId=docklets&dkview=38) installiert sein. Nachdem ich noch etwas Zeit in das Einrichten der Uhren gesteckt hatte, bekam ich nur eine schwarze Uhr ohne Karte. Es hat eine Weile gedauert, die Ursache zu finden. Das Problem ist bereits [bekannt](http://www.aqua-soft.org/board/showthread.php?t=25989&highlight=world+clock) und hängt von den Regionaleinstellungen von Windows ab. Mit deutschen Einstellungen erwartet das System Fließkommazahlen im Format *xxx.xxx.xxx,xx*, während das US-Layout, für das das Docklet geschrieben wurde, *xxx,xxx,xxx.xx* verwendet. Die *World.vba* aus dem genannten Artikel funktioniert hier nicht, da die französischen Einstellungen Zahlen im Format *xxx xxx xxx,xx* verwenden.

Diese zusätzliche Funktion und die beiden Änderungen in *MoveMap()* sollten für die deutschen Einstellungen genügen:

``` text
Function stringToFloat(strMeters)

  if isNull(strMeters) then
    stringToFloat = 0
    exit function
   end if

  'US xxx,xxx.xx to DE xxx.xxx,xx
  strMeters = replace(strMeters, ".", "foobar")
  strMeters = replace(strMeters, ",", ".")
  strMeters = replace(strMeters, "foobar", ",")

  stringToFloat = strMeters

End Function
```

``` text
Function MoveMap()

 centerX = SysStatsModel.Width/2
 centerY = SysStatsModel.Height/2

 latitude = stringToFloat(SysStatsModel.Meters("Latitude"))
 longitude = stringToFloat(SysStatsModel.Meters("Longitude"))

 ' ...

End Function
```

Die angepasste World.vbs könnt ihr herunterladen (so wie sie ist, ohne jede Garantie, Verwendung auf eigene Gefahr, einfach die Datei von World.txt in World.vbs umbenennen). Kopiert die Datei nun in den Ordner *DockletsSysStatsscriptsworld* in eurem AveDesk-Verzeichnis. Wer mehr als eine Instanz der Weltuhr auf dem Desktop haben möchte, kopiert für jede Uhr die Datei *World.ini* aus dem Verzeichnis *DockletsSysStatsconfigs* und benennt sie um. Weist jeder Uhr ihre eigene *.ini*-Datei zu. Andernfalls sind nach dem nächsten Start von AveDesk alle Docklets gleich.

Nachdem ich den Nachmittag damit verbracht habe, herauszufinden, wie es funktioniert, sieht es ziemlich hübsch aus:

![WorldClock](/assets/img/blog/2005/08/wordlclock2.jpg)
