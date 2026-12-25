---
title: "O2-Upgrade für Windows Mobile 6"
date: 2007-07-25 11:26:13
tags: ["gadgets", "troubleshooting"]
description: "Oje, letzten Monat haben alle meine Kollegen ihr MDA aka Hermes 9600 auf eine neuere ROM-Version aktualisiert. Leider konnte ich auf der O2-XDA-Website kein Upgrade für das Xda …"
---

Oje, letzten Monat haben alle meine Kollegen ihr MDA aka Hermes 9600 auf eine neuere ROM-Version aktualisiert. Leider konnte ich auf der [O2-XDA-Website](http://www.my-xda.com/) kein Upgrade für das Xda Trion finden. Auch die [deutsche O2-Website](http://www.o2-online.de/) gibt keine Auskunft über ROM-Upgrades. [Hier](http://www.theunwired.net/index.php?item=available-o2-germany-releases-windows-mobile-6-upgrade-for-xda-trion) fand ich schließlich Informationen, dass O2 seine Windows-Mobile-Upgrades durchaus ernst nimmt, und die wichtigste Information: Alle Upgrades werden direkt von HTC gehostet. Sie haben sogar den O2-Stil auf der Seite [Windows Mobile 6 Update for Xda](http://member.htc.com/ruudownload/O2Wm6SnCheck.aspx) übernommen.

![Windows Mobile 6 Update for Xda](/assets/img/blog/2007/07/htc_upgrade1.png)

Man muss nur die Seriennummer des Windows-Mobile-Geräts (direkt hinter dem Akku) eingeben und die zugehörigen 52 MB herunterladen. Stellt vor der Installation sicher, dass die ActiveSync-Verbindung richtig eingerichtet ist und läuft. Und das ist der einzige Haken an der ganzen Geschichte: Ich habe das ROM-Upgrade zuerst mit meinem Windows-Vista-Rechner versucht. Der Vorgang scheint bis zu dem Punkt zu laufen, an dem die Anwendung die ROM-Dateien hochladen will. Ab hier kommt sie mit Windows Vista oder dem Mobile Device Center nicht zurecht. Also habe ich meinen Windows-XP-Ersatzrechner genommen. Dort schließt man einfach das Gerät an und stellt sicher, dass die ActiveSync-Verbindung steht.

![Diffrent SPL Versions](/assets/img/blog/2007/07/spl3.webp)

Es sieht so aus, als wäre die SPL-Version (was auch immer das ist) bei meinem ersten Versuch nicht aktualisiert worden. Bei der Verbindung über ActiveSync wurde eine andere Version angezeigt (2.03 statt 1.04). Bestätigt man die Installation auf dem Desktop-Rechner, erscheint auf dem Gerät ein Fortschrittsbalken. Nach ungefähr 10 Minuten ist das ROM-Upgrade abgeschlossen, das Gerät startet neu und zeigt den neuen Bildschirm von Windows Mobile 6.

![Xda Trion with windows Mobile 6](/assets/img/blog/2007/07/wm65.png)
