---
title: "Vorschau für Windows Metafiles unter Windows 7"
date: 2012-07-07 10:18:55
tags: ["tools", "plugins", "windows"]
description: "Die Dateivorschau im Windows Explorer ist eine der großartigen Funktionen von Windows, wenn man eine bestimmte Datei sucht. Leider hat Microsoft mit Windows Vista die Vorschau für …"
---

![Works on my machine!](/assets/img/blog/2012/07/worksonmymachine_metro_128x128.png)Die Dateivorschau im Windows Explorer ist eine der großartigen Funktionen von Windows, wenn man eine bestimmte Datei sucht. Leider hat Microsoft mit Windows Vista die Vorschau für Dateien im [Windows Metafile Format](http://msdn.microsoft.com/de-de/library/cc215212.aspx) (.WMF) und [Enhanced Metafile Format](http://msdn.microsoft.com/de-de/library/cc204166.aspx) (.EMF) abgeschaltet. Da ich bei meinem letzten Buchprojekt mit Springer viel mit EMF-Dateien arbeiten musste, suchte ich nach einem Weg, die Vorschau für diese Dateitypen im Windows Explorer zu aktivieren.

![Windows 7 without EMF/WMF preview](/assets/img/blog/2012/07/noemfpreview2.png)

Zum Glück gibt es ein großartiges Plug-in namens [emfplugin](http://code.google.com/p/emfplugin/) von Daniel Gehringer, das die Vorschau aktiviert. Es ist für [x32](http://code.google.com/p/emfplugin/downloads/detail?name=EMFPluginSetup-1.0.2-x86.zip)- und [x64](http://code.google.com/p/emfplugin/downloads/detail?name=EMFPluginSetup-1.0.2-x64.zip)-Rechner verfügbar und sollte sowohl unter Windows Vista als auch unter Windows 7 funktionieren. Nach der Installation (und einem Neustart) kann der Windows Explorer EMF- und WMF-Dateien anzeigen.

![Windows Explorer EMF and WMF thumbnail preview plug-in](/assets/img/blog/2012/07/emfpluginpreview2.png)

Das Plug-in steht unter der MIT-Lizenz, man kann es also bedenkenlos einsetzen. Am Ende bleibt die Frage, warum Microsoft die Vorschau für zwei selbst entwickelte Formate überhaupt abgeschaltet hat und ob sie unter Windows 8 wieder funktioniert.
