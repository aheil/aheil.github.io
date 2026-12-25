---
title: "Spam bekämpfen: Neues Release von Mercury/32"
date: 2008-06-23 00:31:04
tags: ["how-to", "tools"]
description: "Seit ich meinen eigenen Mailserver betreibe, werde ich mit SPAM bombardiert. Mit dem neu erschienenen Mercury/32 v4.61 habe ich beschlossen, auch SpamHalter zu installieren. Wer …"
---

Seit ich meinen eigenen Mailserver betreibe, werde ich mit SPAM bombardiert. Mit dem [neu erschienenen Mercury/32 v4.61](http://www.pmail.com/m32_461.htm) habe ich beschlossen, auch SpamHalter zu installieren. Wer damit noch nie gearbeitet hat, ist am Anfang vielleicht genauso verloren wie ich. Daher hier ein paar Tipps für einen einfachen Einstieg.

Nach der Installation des neuesten Mercury/32 fragt das Setup wahrscheinlich, ob ihr neben anderen Plug-ins auch SpamHalter installieren wollt. Damit es schnell läuft, holt euch die Datei [words4.zip](http://www.ararat.cz/download/words4.zip) von [der SpamHalter-Website](http://www.ararat.cz/eng/show.php?spamhalter). Startet *SpamHalterTools.exe* aus dem Mercury-Verzeichnis und importiert die Datenbank.

![SpamHalter: Merge Word Database](/assets/img/blog/2008/06/image_22.png)

Zuerst müsst ihr in Mercury die '+'-Formen aktivieren. Die Option findet ihr auf dem Reiter 'Advanced' in der 'Mercury Core Module Configuration'.

![Mecury Coe Module Configuration](/assets/img/blog/2008/06/image_642db5a4-dcb7-4b49-a6e4-803450734d49.png)

Definiert nun zwei lokale Postfächer für SPAM- und NOSPAM-Korrekturen:

![SPAM/NOSPAM Correction Mailbox](/assets/img/blog/2008/06/image_be586721-a5bd-4679-a116-4fc8a80fd7fb.png)

Die Korrekturpostfächer müssen in den SpamHalter-Einstellungen auf dem Reiter 'Basic Setting' angegeben werden.

![SpamHalter Basic Settings](/assets/img/blog/2008/06/image_9.png)

Ich war mir nicht sicher und habe daher auch die entsprechenden Aliasse für diese beiden Postfächer angelegt: Vielleicht funktioniert es auch ohne, aber da ich den Mailserver für mehrere DNS-Einträge betreibe, wollte ich auf Nummer sicher gehen.

Erkennt SpamHalter SPAM, steht eine entsprechende Information im Header, die sich z. B. mit Regeln in Microsoft Outlook auswerten lässt.

![Message Header Information](/assets/img/blog/2008/06/image_11.png)

Mit den zuvor angelegten Postfächern korrigiert man False Positives und übersehenen SPAM. Versehentlich als SPAM eingestufte Mails leitet man einfach an das NOSPAM-Postfach weiter, damit das System daraus lernt. Nicht erkannte SPAM-Mails schickt man zur Verarbeitung an das SPAM-Postfach. Fügt einfach das zuvor gewählte Passwort hinzu, um die Korrektur aus der Ferne zu ermöglichen.

![Correct False Positives](/assets/img/blog/2008/06/image_148cfb20-fe66-4a6e-a132-46d2294d3d2a.png)

Mit diesen Schritten bekommt ihr innerhalb weniger Minuten ein recht zuverlässiges System. Nachdem ich ein paar SPAM-Mails an das System geschickt hatte, erkannte es bereits deutschen SPAM.

Man kann noch viel mehr am System drehen, für einen schnellen Einstieg in SpamHalter sollte das aber genügen. Ausführlichere Anleitungen gibt es in der originalen [Dokumentation](http://www.ararat.cz/download/SPAMHALTER.pdf) und auf der [Webseite](http://www.ararat.cz/eng/show.php?spamhalter).
