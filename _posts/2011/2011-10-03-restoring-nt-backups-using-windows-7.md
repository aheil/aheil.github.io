---
title: "NT-Backups unter Windows 7 wiederherstellen"
date: 2011-10-03 11:31:50
tags: ["windows", "tools"]
description: "Nach einem Datenverlust musste ich kürzlich mehrere Backups aus verschiedenen Quellen wiederherstellen. Leider stammten einige davon von einem Rechner mit Windows Server 2003. …"
---

Nach einem Datenverlust musste ich kürzlich mehrere Backups aus verschiedenen Quellen wiederherstellen. Leider stammten einige davon von einem Rechner mit Windows Server 2003. Windows 7 bringt von Haus aus aber offenbar keine Möglichkeit mit, diese Backups wiederherzustellen.

Das [Windows NT Backup - Restore Utility](http://www.microsoft.com/download/en/details.aspx?DisplayLang=en&id=4220) scheint die Lösung für dieses Problem zu sein. Bei der Installation wird man möglicherweise aufgefordert, das **Removable Storage Management** einzuschalten – unter Windows Vista.

![Enable Removable Storage Management Dialog](/assets/img/blog/2011/10/snaghtml541b327e.png)

Genau diese Funktion gibt es in Windows 7 allerdings nicht mehr. Zum Glück hat Microsoft eine weitere Version des Tools für Windows 7 veröffentlicht. Obwohl das Tool selbst nun **Windows NT Backup Restore Utility for Windows 7 and for Windows Server 2008 R2** heißt, findet man es im Web nur als [Update for Windows 7 x64-based Systems (KB974674)](http://www.microsoft.com/download/en/details.aspx?displaylang=en&id=5771) – natürlich genau das, wonach man suchen würde, oder?

Hat man die richtige Version heruntergeladen und installiert, sieht man die vertraute Oberfläche des früheren Backup-Tools.

![Windows NT Backup Restore Utility for Windows 7 and for Windows Server 2008 R2](/assets/img/blog/2011/10/snaghtml543c7d44.png)

Folgt einfach dem **Restore Wizard**, um an eure alten Backups zu kommen.
