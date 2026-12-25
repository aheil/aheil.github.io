---
title: "WRT54GSV4 als Wireless Bridge"
date: 2007-11-18 11:39:14
tags: ["hacks"]
description: "Nach dem Wechsel von WEP auf WPA2 musste ich natürlich mehrere XP- und Vista-Rechner umstellen. Am meisten Ärger machte allerdings die 360, da ich bisher einen D-Link 700AP als …"
---

Nach dem Wechsel von WEP auf WPA2 musste ich natürlich mehrere XP- und Vista-Rechner umstellen. Am meisten Ärger machte allerdings die 360, da ich bisher einen D-Link 700AP als Wireless Bridge verwendet hatte. Da bei mir ein Linksys WRT54GS als Gateway läuft, schien es am einfachsten, ein zweites Gerät derselben Art zu besorgen und mit einer alternativen Firmware als Wireless Bridge einzurichten. Dann stellte ich jedoch fest, dass es in dieser [Serie](http://en.wikipedia.org/wiki/Wrt54g) eine endlose Zahl von Geräten gibt. Als das Gerät da war, merkte ich, dass es sich um Version 7 handelt. Wegen einer Änderung an der Firmware des Herstellers wurde die ROM-Größe des Geräts immer weiter reduziert. In diesem Moment dachte ich, ein WRT54G (alte Bauform und Linux-basiert) wäre vielleicht die bessere Wahl gewesen. Also habe ich das vorhandene Gerät der Version 4 einfach durch das neue ersetzt, und das alte mit seinen 4 MB RAM wurde zur Wireless Bridge.

Für den WRT54GS gibt es einige alternative Firmware-Projekte. Nachdem ich mich durch verschiedene Foren gelesen hatte, schien [OpenWrt](http://openwrt.org/) die beste Wahl zu sein. Zusätzlich schien [X-Wrt](http://x-wrt.org/) für eine einfache Einrichtung geeignet. Bei der Installation von OpenWrt stieß ich auf mehrere Probleme, bis mein Router schließlich gebrickt war. Also musste ich das Gerät über [TFTP](http://www.dd-wrt.com/wiki/index.php/Recover_from_a_Bad_Flash) und die originale [Firmware](http://www-de.linksys.com/servlet/Satellite?c=L_CASupport_C2&childpagename=DE%2FLayout&cid=1175232591719&packedargs=sku%3DWRT54GS&pagename=Linksys%2FCommon%2FVisitorWrapper&lid=9171991719B01&displaypage=download#versiondetail) wiederherstellen.

Nach mehreren Fehlschlägen und weiterer Recherche fand ich mehr und deutlich bessere Dokumentation zu [DD-WRT](http://www.dd-wrt.com/), einschließlich einer Anleitung für [Wireless Bridges](http://www.dd-wrt.com/wiki/index.php/Wireless_Bridge#WPA-Personal). Da v23 nur den WPA2-Mixed-Modus unterstützt, bin ich auf v24 RC4 umgestiegen, das endlich WPA2 Personal beherrscht.
