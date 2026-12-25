---
title: "Bildschirm unter Windows 10 ausschalten"
date: 2019-09-23 08:11:13
tags: ["hacks", "windows"]
description: "Ein Problem, das ihr vielleicht auch habt: Wie schaltet man den Bildschirm seines Laptops aus, ohne die Energieeinstellungen zu ändern und ohne zusätzliche Tools? Am besten mit …"
---

Ein Problem, das ihr vielleicht auch habt: Wie schaltet man den Bildschirm seines Laptops aus, ohne die Energieeinstellungen zu ändern und ohne zusätzliche Tools? Am besten mit einem Tastenkürzel? Ist euch aufgefallen, dass Windows das gar nicht bietet?

Hier ist die Batch-Datei, die man dafür anlegen muss. Ja, jemand hat dafür eine Batch-Datei geschrieben. Erstellt eine Verknüpfung dazu, weist ihr ein Tastenkürzel zu und seid glücklich. Ihr könnt [die Batch-Datei auch aus dem TechNet herunterladen](https://gallery.technet.microsoft.com/scriptcenter/Turn-off-screen-4d173e0a). Auf meinem Rechner (mit Windows 10) funktioniert es.

``` text
powershell (Add-Type '[DllImport(\"user32.dll\")]^public static extern int SendMessage(int hWnd, int hMsg, int wParam, int lParam);' -Name a -Pas)::SendMessage(-1,0x0112,0xF170,2)
```

Gefunden im TechNet: <https://gallery.technet.microsoft.com/scriptcenter/Turn-off-screen-4d173e0a>
