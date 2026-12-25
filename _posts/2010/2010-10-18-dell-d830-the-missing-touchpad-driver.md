---
title: "Dell D830: Der fehlende Touchpad-Treiber"
date: 2010-10-18 10:49:41
tags: ["how-to", "troubleshooting", "windows"]
description: "Seit dem Umstieg auf Windows 7 x64 auf meinem Dell Latitude D830 musste ich mit dem Standardverhalten von Touchpad und Pointing Stick leben, da es keine 64-Bit-Treiber für Windows …"
---

Seit dem Umstieg auf Windows 7 x64 auf meinem Dell Latitude D830 musste ich mit dem Standardverhalten von Touchpad und Pointing Stick leben, da es keine 64-Bit-Treiber für Windows 7 gibt.

Endlich habe ich die richtigen Treiber für mein System gefunden. Ihr bekommt sie auf der [Dell-Seite für Treiber und Downloads](http://support.euro.dell.com/support/downloads/driverslist.aspx?os=WV64&catid=17&dateid=-1&impid=-1&osl=EN&typeid=-1&formatid=-1&servicetag=&SystemID=LAT_PNT_PM_D430&hidos=WW1&hidlang=en&TabIndex=&scanSupported=False&scanConsent=False) zum Dell Latitude D430. Einen ausdrücklichen Windows-7-Treiber gibt es nicht, der 64-Bit-Treiber für Windows Vista funktionierte bei mir aber einwandfrei.

![Dell Touchpad on D830 with Windows 7 x64](/assets/img/blog/2010/10/snaghtml3c3a0c4.png)

Damit ihr den richtigen Treiber erwischt: Der Dateiname lautet R157047. Der Treiber gibt vollen Zugriff auf die Funktionen von Touchpad und Pointing Stick, einschließlich der Klickfunktion des Sticks.

![R157047.exe - 64-bit Driver working on Windows 7](/assets/img/blog/2010/10/snaghtml3c58e5d1.png)

Download: [Treiber & Downloads für Latitude D430](http://support.euro.dell.com/support/downloads/driverslist.aspx?os=WV64&catid=17&dateid=-1&impid=-1&osl=EN&typeid=-1&formatid=-1&servicetag=&SystemID=LAT_PNT_PM_D430&hidos=WW1&hidlang=en&TabIndex=&scanSupported=False&scanConsent=False)
