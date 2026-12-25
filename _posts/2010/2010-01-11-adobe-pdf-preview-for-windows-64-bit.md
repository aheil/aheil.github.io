---
title: "Adobe-PDF-Vorschau für Windows 64-Bit"
date: 2010-01-11 23:49:18
tags: ["how-to", "tools"]
description: "Microsofts Windows 7, Outlook 2007 und Adobes Acrobat vertragen sich auf 64-Bit-Systemen einfach nicht. Bekommt man ein PDF per E-Mail, kann Outlook es in der Regel nicht anzeigen."
---

Microsofts Windows 7, Outlook 2007 und Adobes Acrobat vertragen sich auf 64-Bit-Systemen einfach nicht. Bekommt man ein PDF per E-Mail, kann Outlook es in der Regel nicht anzeigen.

![Outlook PDF Preview](/assets/img/blog/2010/01/image_bce6728b-dba0-40be-ab48-da605b87e61e.png)

Wählt man *Preview File*, erscheint nur die Meldung, der *PDF Preview Handler for Vista* (Vista!?) habe einen Fehler verursacht.

![Outlook PDF Preview Handler for Vista](/assets/img/blog/2010/01/image_88460432-d69a-4581-92ff-79f5b389bec2.png)

Bisher lässt sich die PDF-Datei nur ansehen, indem man sie in einem externen PDF-Reader öffnet. Leo Davidson [stellt einen Fix bereit](http://www.pretentiousname.com/adobe_pdf_x64_fix/index.html), der das Problem endlich löst. Holt euch den Fix und startet den darin enthaltenen *Adobe Reader preview handler x64 fixer.exe*.

![Leo Davidson's Preview Handler Fix](/assets/img/blog/2010/01/image_0a90a3d2-178c-498f-9133-7217c3b9b7601.png)

Nach dem Anwenden des Fixes werden sowohl die *32-bit AppID* als auch die *64-bit AppID* als korrekt angezeigt.

![Leo Davidson's Preview Handler Fix](/assets/img/blog/2010/01/image_e04da326-2c49-47d0-aceb-14e392996ae0.png)

Kein Neustart nötig, einfach zurück zu Outlook (hat sogar ohne Neustart der Anwendung funktioniert) et voilà.

![Fixed Outlook PDF Preview](/assets/img/blog/2010/01/image_d370cfbe-d92b-4b19-9b9d-83757bb3ec61.png)

Danke an [Leo Davidson](http://www.pretentiousname.com/) für diesen hervorragenden Fix. Gut gemacht.
