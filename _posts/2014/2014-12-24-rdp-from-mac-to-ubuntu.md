---
title: "Per RDP vom Mac auf Ubuntu"
date: 2014-12-24 14:39:46
tags: ["linux", "mac"]
description: "Derzeit bin ich dabei, meinen gesamten Hausautomationsserver von Windows 2003 auf ein Ubuntu LTS umzuziehen. Die Verbindung zum neuen Server per SSH ist allerdings recht mühsam. …"
---

Derzeit bin ich dabei, meinen gesamten Hausautomationsserver von Windows 2003 auf ein Ubuntu LTS umzuziehen. Die Verbindung zum neuen Server per SSH ist allerdings recht mühsam. Da ich [openHAB](http://www.openhab.org/) einschließlich des Eclipse-basierten Editors nutze, würde ich mich von Windows und Mac aus lieber per RDP mit dem Server verbinden.

Ich habe es eine ganze Weile mit XRDP versucht, aber fast aufgegeben, da es immer Ärger gab: Entweder kam keine Verbindung zustande, oder es gab gar keinen Desktop.

Daher ein großes Lob an [Mike Rehner](http://www.babarehner.com/), der eine Schritt-für-Schritt-Anleitung zur Installation und Konfiguration von XRDP unter Ubuntu erstellt hat.

https://www.youtube.com/watch?v=L1ay7toiJ6k

Diese 20 Minuten lohnen sich absolut, vor allem weil er zwei, drei Hinweise gibt, die ich bisher in keinem anderen Tutorial gefunden habe, etwa:

- man braucht einen 2D-Desktop wie das [MATE Desktop Environment](http://mate-desktop.org/%20%20)
- man muss sich mehrmals per RDP verbinden, da der erste oder zweite Versuch fehlschlagen kann
- wie man die XRDP-Einstellungen ändert, um sich mit einer vorherigen Sitzung zu verbinden

Und hier der Beweis, dass ich mich vom Mac aus mit Ubuntu verbinden konnte:

![XRDP Mac OS X Ubuntu](/assets/img/blog/2014/12/rdp.png)
