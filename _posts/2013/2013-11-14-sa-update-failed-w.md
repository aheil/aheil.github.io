---
title: "sa-update"
date: 2013-11-14 08:40:01
tags: ["troubleshooting", "tools"]
description: "Seit geraumer Zeit ließ sich meine SpamAssassin-Installation unter Windows nicht mehr aktualisieren. Sie beendete sich einfach mit Exit-Code 4. Leider läuft SpamAssassin auf …"
---

![SpamAssassin](/assets/img/blog/2013/11/Crossover-FTWarrowlogo2.png)Seit geraumer Zeit ließ sich meine SpamAssassin-Installation unter Windows nicht mehr aktualisieren. Sie beendete sich einfach mit Exit-Code 4. Leider läuft SpamAssassin auf diesem Server schon recht lange, und oft vergisst man Systeme, die laufen, bis sie ausfallen. Ein genauerer Blick auf die Fehlermeldung zeigte, dass sa-update Probleme mit einigen der vorkonfigurierten Channels hatte.

``` text
C:\SpamAssassin>sa-update.exe -v --nogpg --channelfile UpdateChannels.txt
channel: no 'mirrors.khop-bl.sa.khopesh.com' record found, channel failed
channel: no 'mirrors.khop-general.sa.khopesh.com' record found, channel failed
channel: no 'mirrors.khop-sc-neighbors.sa.khopesh.com' record found, channel failed
Update failed, exiting with code 4

C:\SpamAssassin>if NOT EXIST .\share\3.003001\updates_spamassassin_org.cf EXIT /B 1
```

Laut der [Dokumentation von sa-update](http://spamassassin.apache.org/full/3.1.x/doc/sa-update.html) könnte es ein Problem beim Herunterladen und Entpacken der Updates geben.

> An exit code of 4 or higher, indicates that errors occurred while attempting to download and extract updates.

Da *sa-update.bat* auf eine Datei namens *updatechannels.txt* verweist, findet man die fehlschlagenden Channels wahrscheinlich dort.

``` text
# see http://khopesh.com/wiki/Anti-spam#sa-update_channels
# for more information

updates.spamassassin.org
khop-bl.sa.khopesh.com
khop-general.sa.khopesh.com
khop-sc-neighbors.sa.khopesh.com
```

Etwas tieferes Graben ergab, dass die von Adam Katz unter http://www.khopesh.com/ bereitgestellten Channels nicht mehr gepflegt werden. Am einfachsten wird man die Fehler daher los, indem man die Einträge endgültig aus der Datei entfernt. Dann bleibt nur noch der offizielle Channel *updates.spamassasin.org* übrig.
