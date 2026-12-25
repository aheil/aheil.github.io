---
title: "Boot Camp und Windows 8: Me haz Drivers?"
date: 2012-10-28 22:37:47
tags: ["windows", "how-to", "mac"]
description: "Ihr habt ein MacBook Pro? Ihr nutzt Boot Camp? Ihr verwendet Mac und Windows? Ihr wollt auf Windows 8 aktualisieren, zögert aber noch, weil Apple keine neue Boot-Camp-Version mit …"
---

![Works on my Machine](/assets/img/blog/2012/10/worksonmymachine_metro_128x128.png)Ihr habt ein MacBook Pro? Ihr nutzt [Boot Camp](http://www.apple.com/support/bootcamp/)? Ihr verwendet Mac und Windows? Ihr wollt auf Windows 8 aktualisieren, zögert aber noch, weil Apple keine neue Boot-Camp-Version mit Unterstützung für Windows 8 veröffentlicht hat? Vorab: Ich habe es getan. Zugegeben, ich habe vor dem Upgrade auf Windows 8 keinen einzigen Gedanken an Treiber verschwendet – und trotzdem blogge ich gerade unter Windows 8 auf meinem MacBook Pro.

**Was passiert beim Upgrade?**

Nach dem Upgrade funktionieren einige Geräte, andere nicht. Auch wenn der Upgrade Assistant von Microsoft in seinem Bericht keine Inkompatibilitäten mit den Geräten des MacBooks anzeigt, werden sie wahrscheinlich nicht funktionieren.

![Windows 8 Upgrade Assistant Report](/assets/img/blog/2012/10/compatible.png)

Nach der Installation zeigt Windows 8 in der Liste *Devices* verschiedene Geräte an, für die keine Treiber verfügbar sind. Andere werden gar nicht erst erkannt, das WLAN des MacBook Pro zum Beispiel findet Windows 8 überhaupt nicht. Funktionstasten und Tastaturbeleuchtung funktionieren nicht, und der Grafikchipsatz wechselt die Auflösung gelegentlich zwischen der nativen Auflösung des MacBooks und etwa 800x600.

**Woher bekomme ich die Windows-8-Treiber für mein MacBook Pro?**

Um die Treiberprobleme zu lösen, **startet man einfach unter Mac OS den Boot Camp Assistant** und folgt den Anweisungen, bis man vor diesem Dialog steht.

![Boot Camp Assistant Task](/assets/img/blog/2012/10/2012-10-28_22-31-05.png)

Wählt **Download the latest Windows support software from Apple** und fahrt fort. Im nächsten Schritt folgt ihr den Anweisungen auf dem Bildschirm und brennt entweder eine DVD/CD oder kopiert die Dateien auf ein USB-Laufwerk oder in einen von Windows aus erreichbaren Ordner (legt die Dateien aber nicht auf der Mac-OS-Partition ab).

**Will it blend work?**

Startet Windows 8 neu, legt die Disc ein oder steckt den Stick an und wählt die **setup.exe im Ordner WindowsSupport**. Damit wird eine ganze Reihe von Treibern installiert.

![Boot Camp Windows Drivers](/assets/img/blog/2012/10/setup_exe.png)

Laut Apples [Boot Camp 4.0 FAQ](http://support.apple.com/kb/HT4818) enthalten die Windows Support Files folgende Treiber:

- Apple Bluetooth
- Apple Keyboard Support
- Apple Remote Driver
- Apple Trackpad
- Atheros 802.11 Wireless
- ATI Graphics
- Boot Camp control panel for Microsoft Windows
- Boot Camp System Task Notification item (System Tray)
- Broadcom Wireless
- Intel Chipset Software
- Intel Integrated Graphics
- iSight Camera
- Marvel Yukon Ethernet
- nVidia Graphics
- Cirrus Logic Audio
- Realtek Audio
- SigmaTel Audio
- Startup Disk control panel for Microsoft Windows

Nach Installation und Neustart scheint alles zu funktionieren: Die Icons von Windows Bluetooth und Boot Camp erscheinen im Infobereich, Lichtsensor, FaceTime-Kamera und Ton funktionieren perfekt, und die Grafikkarte läuft butterweich.

![Windows Networks under Boot Camp](/assets/img/blog/2012/10/win8_wifi.png)

Noch ein Wort zu den Funktionstasten: Die funktionieren nicht von Haus aus. Man muss das *Boot Camp Control Panel* über den Tray starten, zum Reiter *Keyboard* wechseln und dort *Use all F1, F2…* ankreuzen.

![Boot Camp Control Panel](/assets/img/blog/2012/10/Keyboard.png)

Windows 8 auf dem MacBook Pro ist auch ohne Touchdisplay und Retina ein großartiges Erlebnis. Das Upgrade ohne Prüfung der Treiber war natürlich ein Anfängerfehler. Ich hatte aber gehofft (ja, ich weiß, **Hoffnung ist keine Strategie**), dass Windows die Treiber beim In-Place-Upgrade behält. Dass alle Treiber noch funktionieren, zeigt jedenfalls deutlich, dass sich die Treiberarchitektur von Windows 7 zu Windows 8 überhaupt nicht geändert hat. Das ist gut, weil die Hersteller ihre Treiber nicht hastig an eine neue Architektur anpassen müssen. Andererseits zeigt es, dass sich beim Umgang von Windows mit der Hardware nicht viel verbessert hat. Aber vielleicht ist das auch gar nicht nötig.

Macht vor dem Upgrade auf Windows 8 ein Backup! Ich habe dafür [Acronis True Image 2013](http://www.acronis.eu/homecomputing/products/trueimage/) verwendet. Auch ohne an Treiber zu denken, war ich nicht sicher, ob das Upgrade mit Boot Camp auf dem Rechner die Kiste vielleicht lahmlegt. Sichert auch eure Mac-OS-Partition mit [Time Machine](http://support.apple.com/kb/HT1427).

Und denkt daran, Kinder: Das hat **auf meinem Rechner** funktioniert und kann auf eurem schiefgehen. Außerdem gibt es von Apple wahrscheinlich keinen Support für **Boot Camp 4.0** mit Windows 8.
