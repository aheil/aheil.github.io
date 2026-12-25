---
title: "Bluetooth-Problem mit ActiveSync"
date: 2006-10-04 15:21:30
tags: ["troubleshooting", "windows"]
description: "Aus unbekannten Gründen teilte mir Windows mit, dass die Synchronisierung mit meinem Windows-Mobile-Gerät nicht mehr möglich sei. Die Fehlermeldung verwies auf ein Problem mit dem …"
---

Aus unbekannten Gründen teilte mir Windows mit, dass die Synchronisierung mit meinem Windows-Mobile-Gerät nicht mehr möglich sei. Die Fehlermeldung verwies auf ein Problem mit dem COM-Port. Aus irgendeinem Grund war der COM-Port in ActiveSync auf Port 3 zurückgesetzt worden. Da ich auf meinem m200 den Toshiba Bluetooth Manager verwende, musste ich den Port wieder auf 7 stellen.

![Connection Settings](/assets/img/blog/2006/10/active_sync012.png)

Danach musste ich noch die Partnerschaft auf meinem mobilen Gerät aktualisieren. Nachdem ich im Dialog mit den Bluetooth-Einstellungen des Geräts ActiveSync aktiviert hatte, funktionierte die Bluetooth-Verbindung wieder.

![Partnerschaftseinstellungen](/assets/img/blog/2006/10/active_sync022.png)
