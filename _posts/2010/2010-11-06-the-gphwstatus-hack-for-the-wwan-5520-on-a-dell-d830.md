---
title: "Der GPHWStatus-Hack für das WWAN 5520 im Dell D830"
date: 2010-11-06 23:16:39
tags: ["how-to", "hacks", "windows"]
description: "Ich habe gerade ein neues (altes) WWAN 5520, eine 3G/UMTS-Karte bzw. ein Modem, für mein Dell D830 bekommen. Ohne einen Hack funktionierte die Karte allerdings nicht. Im Folgenden …"
---

Ich habe gerade ein neues (altes) **WWAN 5520**, eine 3G/UMTS-Karte bzw. ein Modem, für mein Dell D830 bekommen. Ohne einen Hack funktionierte die Karte allerdings nicht. Im Folgenden zeige ich, was zu tun ist, um die Karte in einem Dell D830 (oder vielleicht auch in einer anderen älteren Dell-Latitude- oder XPS-Maschine) zum Laufen zu bringen.

![WWAN 5520](/assets/img/blog/2010/11/image2.webp) Zuerst braucht man natürlich die Karte. Das Dell Latitude D830 hat (wie viele andere ältere Dells) bereits einen leeren Steckplatz dafür. Öffnet man die Abdeckung (d. h. entfernt man die Tastatur), findet man ihn unten links im Gehäuse. Die Antennenkabel sollten schon da sein, wahrscheinlich mit einem kleinen Schutz an den Enden. Ich brauchte einen Moment, um zu erkennen, welches Kabel wohin gehört. Eines ist weiß, das andere schwarz markiert, und an den Anschlüssen befindet sich jeweils ein **großer weißer und schwarzer Pfeil** (das war tatsächlich so offensichtlich, dass ich es nicht gleich bemerkt habe).

Einstecken, Deckel schließen und den Rechner wieder einschalten (hoffentlich war er vorher ausgeschaltet). Nach dem Start von Windows (wer dieses Blog liest, weiß, dass es um Windows 7 64-Bit geht) übernimmt **Windows Update**, oder versucht es zumindest und scheitert glorreich daran, Treiber zu finden.

![Driver Software Installation](/assets/img/blog/2010/11/snaghtml7a01981.png)

Niemals aufgeben, niemals kapitulieren, schließlich geht es hier um Dell. Und wie ich kürzlich beim [fehlenden Touchpad-Treiber](/blog/dell-d830-the-missing-touchpad-driver) gelernt habe, gibt es vielleicht auch für alles andere einen Treiber. Wieder nehmen wir einen 64-Bit-Treiber für Windows Vista. In diesem Fall erledigt der Treiber **Wireless Mobile Broadband MiniCard** für Windows Vista 64-Bit die Arbeit.

![SNAGHTML7fabea](/assets/img/blog/2010/11/snaghtml7fabea1.png)

Auf der Dell-Downloadseite für [Kommunikationstreiber](http://support.dell.com/support/downloads/driverslist.aspx?os=WV64&catid=20&dateid=-1&impid=-1&osl=EN&typeid=-1&formatid=-1&servicetag=23WGV3J&SystemID=Latitude+D830&hidos=WV64&hidlang=en&TabIndex=&scanSupported=False&scanConsent=False) gibt es jede Menge anbieterspezifische Treiber (Vodafone, Cingular, Telus und andere Anbieter, von denen ich noch nie gehört habe). Unserer gehört zu keinem Anbieter, ignoriert also alles mit einem Anbieternamen. Nur um sicherzugehen, der gesuchte Treiber heißt **R159896.EXE.**

Die SIM-Karte sitzt direkt im Akkufach, wie im [D830 Service Manual](http://support.dell.com/support/edocs/systems/latd830/en/SM_EN/minicard.htm#wp1126677) von Dell zu sehen ist. Achtet auf die richtige Ausrichtung der abgeschnittenen Ecke, und bei einer Vertragskarte darauf, dass sie mit einer PIN geschützt ist. Das Akkufach ist nicht gesichert, und wenn man seinen Laptop nicht ständig im Auge hat... nun ja, man weiß nie. Gut zu wissen ist vielleicht noch, dass die SIM im Dell kein Hot-Swapping unterstützt. Anders als z. B. beim iPhone 3GS muss man den Laptop also herunterfahren, bevor man die Karte einsetzt.

Ist alles eingebaut, installiert und eingesetzt, meldet das **Dell Mobile Broadband Card Utility**:

> *No Service<br /> SIM Not Found – Check Orientation*

Nein, schaltet den Laptop nicht wieder aus, die Ausrichtung stimmt wahrscheinlich. Es gibt dafür eine (nicht ganz so offensichtliche) Lösung.

![No Service](/assets/img/blog/2010/11/snaghtml8a9b861.png)

Startet den **Registrierungs-Editor** (regedit.exe) und navigiert zu

``` text
ComputerHK_LOKAL_MACHINESOFTWAREWow6432NodeNovatel WirelessNextGenCommon
```

und ändert **GPSHWStatus** auf **1.** Damit wird der GPS-Chip auf der Karte aktiviert. Aus welchem Grund auch immer ist der Chip bei den Dell-Treibern standardmäßig deaktiviert. Aktiviert man den GPS-Chip, wird jedoch die gesamte Karte aktiviert. Es wäre interessant, hier etwas tiefer zu graben, fürs Erste reicht aber, dass es funktioniert.

![GPSHWStatus Hack](/assets/img/blog/2010/11/snaghtml94f92f1.png)

Startet entweder den Rechner neu oder beendet und startet einfach das Broadband Card Utility.

![GPS-Status](/assets/img/blog/2010/11/snaghtml976b711.png)

Mit diesem **GPHWStatus**-Hack funktioniert nicht nur die 3G-Karte, auch die GPS-Hardware wird aktiviert und sollte über das Tool verfügbar sein.
