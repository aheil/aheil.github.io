---
title: "Vergesst euer Crosskabel nicht, wenn ihr ein EZControl XS1 aktualisiert"
date: 2013-09-26 22:13:47
tags: ["hack-the-planet", "gadgets"]
description: "Mit SEO-freundlichen Titeln habe ich es nicht so, und nichts beschreibt den Aufruhr heute Abend beim Upgrade eines Teils meiner Hausautomation besser. Ich ändere nicht immer ein …"
---

Mit SEO-freundlichen Titeln habe ich es nicht so, und nichts beschreibt den Aufruhr heute Abend beim Upgrade eines Teils meiner Hausautomation besser.

Ich ändere nicht immer ein laufendes System. Aber wenn, dann mache ich es garantiert kaputt. Und wenn ich etwas ändere, dann natürlich immer buchstäblich alles auf einmal.

Während meines Arbeitstags halte ich mich strikt an einige Regeln, zum Beispiel

- **Never change a running system**,
- **ändere immer nur eine Sache auf einmal** und
- **verwende keine Beta-Software in einer Produktivumgebung**

Zu Hause vergesse ich diese Regeln allerdings gründlich. Deshalb bastle ich seit Tagen an meinem WLAN herum und stelle alles auf IEEE 802.11n um, einschließlich eines neuen Full-Duplex-Repeaters und neuer Access Points mit exotischen Chipsätzen, die ganz bestimmte Builds von [DD-WRT](http://www.dd-wrt.com/) brauchen.

Während ich noch langsame Pings, Verzögerungen und zufällig fehlende Segmente meines Netzwerks untersuchte, beschloss ich, auch noch mein [EZControl XS1](http://www.ezcontrol.de/content/view/36/28/) auf die allerneueste verfügbare (Beta-)Firmware zu aktualisieren.

Als ich das Gerät in den Bootloader-Modus versetzt hatte und die neueste Firmware (per Browser) hochladen wollte, schlug der HTTP-Request fehl, und jeder Browser auf jedem Betriebssystem erklärte mir, die Seite könne nicht angezeigt werden. Zurück im Bootloader hieß es, die Prüfung der hochgeladenen Firmware sei fehlgeschlagen. Auch die Aktualisieren-Schaltfläche des Browsers half nicht viel. So macht man wie ein Boss in Sekunden aus einem 300-\$-Gadget einen Briefbeschwerer.

![Crossover Cable](/assets/img/blog/2013/09/Crossover-FTWcrossover.jpg)Wie wohl jeder in einem solchen Moment wühlte ich in meiner Kiste mit längst vergessenen Netzwerkkabeln und fischte das wahrscheinlich einzige [Crossover-Kabel](http://en.wikipedia.org/wiki/Crossover_cable) im Umkreis von zwei Autostunden heraus. Ein Hoch auf mich, dass ich noch eines besitze.

Kein Witz, die meisten Kids von heute wissen nicht einmal, dass es so etwas gab. Es ist die Art Kabel, die man lange vor WLAN benutzte. Vor dem Zeitalter der Switches, Router und Hubs, als man versuchte, zwei Rechner direkt per Ethernet zu verbinden.

Ist man über das Crossover-Kabel mit dem XS1 verbunden, lässt sich die Firmware ohne jedes Problem hochladen. Macht man dasselbe über WLAN, geht irgendetwas auf Schicht 2 oder 3 oder vielleicht 4 schief – oder auch nicht. Wir werden es nie erfahren.

Wenn ihr das nächste Mal die Firmware irgendeines Geräts über das Netzwerk aktualisiert, haltet euer Crosskabel bereit, ihr werdet es wahrscheinlich brauchen.

Nächstes Mal ändere ich kein laufendes System, ändere immer nur eine Sache auf einmal und verwende nie wieder Betas in einer Produktivumgebung… Wer's glaubt.
