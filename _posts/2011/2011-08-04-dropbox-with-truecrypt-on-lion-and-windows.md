---
title: "DropBox mit TrueCrypt unter Lion und Windows"
date: 2011-08-04 22:48:14
tags: ["tools", "mac", "security", "windows"]
description: "Nachdem mein neues MacBook angekommen war, wollte ich eine ganze Reihe von Dateien zwischen beiden Systemen synchronisieren. Der Einfachheit halber entschied ich mich für DropBox …"
---

Nachdem mein neues MacBook angekommen war, wollte ich eine ganze Reihe von Dateien zwischen beiden Systemen synchronisieren. Der Einfachheit halber entschied ich mich für [DropBox](http://dropbox.com/) statt eines USB-Sticks und aus Sicherheitsgründen für [TrueCrypt](http://www.truecrypt.org/), um einige meiner vertraulichen Daten in den DropBox-Ordnern zu verschlüsseln.

Ein TrueCrypt-Container in der DropBox ist recht praktisch, da ich meine DropBox-Ordner mit verschiedenen Rechnern synchronisiere (z. B. bei der Arbeit). Dort möchte ich auf diese Dateien aber weder zugreifen, noch möchte ich, dass ein Admin sich meine "ach so geheimen" Dateien ansieht (womit ich nicht sage, dass das jemand tun würde).

![DroppBox with TrueCrypt on Lion and Windows](/assets/img/blog/2011/08/dropboxtruecrypt.png)

Mit meinem eingerosteten Mac-OS-Kung-Fu musste ich zuerst TrueCrypt installieren. Natürlich schlug das fehl, und da es die erste App war, die ich unter Lion installieren wollte, war das etwas demotivierend. Vorher muss man nämlich eine Version von MACFuse installieren. Die offizielle Version scheint nicht aktuell zu sein, Gerüchten zufolge kann man aber die neueste Version von [Tuxera.com](http://www.tuxera.com/mac/macfuse-core-10.5-2.1.9.dmg) verwenden.

Sind MACFuse und TrueCrypt eingerichtet und ist der Rechner neu gestartet, legt man in der DropBox einen TrueCrypt-Container an. Unter OS X Lion wählt man als Dateisystem am besten FAT, damit sich der Container auch unter Windows einbinden lässt. Allerdings wird bei jeder Änderung der gesamte Container synchronisiert. Bei einer 256-MB-Datei ist das nicht sehr effizient. Offenbar kann man aber den Zeitstempel des TrueCrypt-Containers abschalten und so die Synchronisierung vermeiden. Der Container wird dann nicht mehr komplett synchronisiert, wenn sich Dateien darin ändern, die Dateien selbst werden aber weiterhin aktualisiert. Zum Abschalten öffnet man TrueCrypt, wählt **Settings / Preferences...**, dann den Reiter **Security** und deaktiviert **Preserve modifications timestamp of file container**.

![TrueCrypt Settings on OS X Lion](/assets/img/blog/2011/08/truecryptsettingsmac.png)

Dasselbe muss man natürlich auch unter Windows tun.

![TrueCrypt Settings on Windows 7](/assets/img/blog/2011/08/04-08.webp)

Sind beide Einstellungen vorgenommen, dauert nur noch die erste Synchronisierung des Containers etwas länger. Danach werden nur die Dateien im Container aktualisiert. Für mich scheint das eine recht gute Lösung zu sein, um meine Rechner synchron zu halten und Neugierige von meinen privaten Sachen fernzuhalten. Die Einrichtung ist recht einfach, nur der Ärger mit MACFuse war ziemlich lästig.
