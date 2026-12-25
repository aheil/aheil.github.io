---
title: "Weil ihr beim Upgrade Assistant so ungeduldig wart: So kommt ihr an die ISO-Datei von Windows 8"
date: 2012-10-28 15:50:44
tags: ["windows", "how-to"]
description: "Windows 8 ist da. Zwei Tage sind vergangen, und nach so langem Warten habt ihr Windows 8 wahrscheinlich schon gekauft und heruntergeladen, da Microsoft ein zeitlich begrenztes …"
---

Windows 8 ist da. Zwei Tage sind vergangen, und nach so langem Warten habt ihr [Windows 8 wahrscheinlich schon gekauft und heruntergeladen](http://windows.microsoft.com/), da Microsoft ein zeitlich begrenztes Angebot [zu einem tollen Preis macht, wenn man bereits einen PC mit Windows XP, Vista oder Windows 7 hat](/blog/windows-8-pricing).

Hat man den Kauf abgeschlossen (Kreditkarte oder PayPal werden akzeptiert), zeigt der Windows Upgrade Assistant irgendwann nach dem Download den folgenden Dialog:![Install Windows 8](/assets/img/blog/2012/10/27-10-2012-23-38-031.png)

Weil ihr so lange gewartet habt, **seid ihr ziemlich ungeduldig** und wählt gleich die erste Option, weil ihr denkt, das Medium könnt ihr auch später noch erstellen… Dann installiert der Upgrade Assistant Windows 8. Und **eine Option, das Medium später zu erstellen, gibt es nicht mehr**.

Was nun? Wer nur die Dateien braucht, kann die **versteckten Dateien im Windows Explorer** einblenden (das geht jetzt im Ribbon). Dann sieht man einen Ordner **ESD im Wurzelverzeichnis des Laufwerks, der einen Windows-Ordner mit den heruntergeladenen Installationsdateien enthält**. Davon kann man bei Bedarf eine Sicherung machen.

![Hidden ESD Folder](/assets/img/blog/2012/10/esd1.png)

Versucht man, mit dem Upgrade Assistant erneut eine .iso-Datei zu erstellen, scheitert das wahrscheinlich mit folgendem Ergebnis.

![Windows 8 isn't available for download](/assets/img/blog/2012/10/notavailable1.png)

Wer die .iso-Datei trotzdem braucht (oder einfach haben will), kommt aber noch daran. Sucht zuerst in euren Mails die Bestellbestätigung für Windows 8. Ganz oben in der Mail steht ein Link, um Windows erneut herunterzuladen.

![Thanks for your order](/assets/img/blog/2012/10/thanks.png)

Über den Link ladet ihr das Windows-8-Setup (windows8-setup.exe) herunter. Nach dem Start könnt ihr direkt wählen, ob ihr installieren, herunterladen oder die Installation wie oben gezeigt verschieben möchtet. Wählt *Install by creating a media* und dann, ob ihr eine DVD brennen oder die Dateien auf einen USB-Stick kopieren wollt (3 GB erforderlich).

![Choose which media to use](/assets/img/blog/2012/10/choose1.png)

Danach werdet ihr gefragt, wo die .iso-Datei gespeichert werden soll, und der Download beginnt sofort.

Mehr ist nicht zu tun. Ob ihr ungeduldig wart, zu schnell geklickt, nicht genau gelesen oder einfach "Weiter", "Weiter", "Weiter" geklickt habt: Es gibt immer noch einen Weg, nachträglich an die .iso-Datei zu kommen.
