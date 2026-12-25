---
title: "Fehlgeschlagene Modulinstallationen auf einem Thecus entfernen"
date: 2013-11-27 08:55:00
tags: ["troubleshooting", "how-to", "linux"]
description: "Aus welchem Grund auch immer kann die Installation eines Moduls auf einem Thecus-NAS fehlschlagen. In einem solchen Fall lässt sich das Modul womöglich nicht einmal mehr …"
---

Aus welchem Grund auch immer kann die Installation eines Moduls auf einem Thecus-NAS fehlschlagen. In einem solchen Fall lässt sich das Modul womöglich nicht einmal mehr entfernen. Ich hatte das Problem auf meinem Thecus N4200PRO mit der neuesten 32-Bit-Firmware 5.03.01.

**Symptome**

Zu den Symptomen gehörte ein Modul, das überhaupt nicht startete und folgende Meldung ausgab:

``` text
Module[Mail Server]: Enable Fail.
```

Die Deinstallation des Moduls brach mit dieser Meldung ab:

``` text
Module[Mail Server]: Uninstall Fail.
```

Schlimmer noch: Auch eine Neuinstallation war nicht möglich, da der Server annahm, das Modul sei bereits installiert. Das manuelle Hochladen des Moduls schlug ebenfalls fehl.

Um dieses Mexican Standoff aufzulösen, muss man etwas tiefer in das Thecus einsteigen.

**Voraussetzungen**

Stellt zunächst sicher, dass das [SSH-Modul (HiSSH)](http://www.thecus.com/media_news_page.php?NEWS_ID=4200) installiert und aktiviert ist.

![HiSSH Module](/assets/img/blog/2013/11/HiSSH1.png)

Meldet euch als Benutzer **root** mit demselben Passwort an, das ihr für den Admin-Benutzer vergeben habt.

``` text
macbookpro:~ andreas$ ssh 192.168.1.254 -l root
root@192.168.0.101's password:
root@127.0.0.1:~#
```

**Aufräumen**

Je nachdem, was bei der Installation schiefging, sind nur einige der folgenden Schritte nötig, um das Modul zu beseitigen.

Dateien des Moduls können in den folgenden drei Verzeichnissen liegen und müssen entfernt werden.

``` text
/raid/data/module/cfg/module.rc/
/raid/data/module/
/img/htdocs/module/
```

Findet ihr dort etwas, das zu eurem Modul gehört (in meinem Fall Mailserver), könnt ihr es mit einem der folgenden Befehle entfernen.

``` text
rm -rf "/raid/data/module/cfg/module.rc/Mailserver.rc"
rm -rf "/raid/data/module/Mailserver"
rm -f "/img/htdocs/module/Mailserver"
```

Sind alle zugehörigen Dateien entfernt, geht es an die Datenbank, wo die beiden betroffenen Tabellen bereinigt werden. Da *sqlite* keine Rückmeldung zu erfolgreichen Operationen gibt, prüft vorher, ob die Einträge vorhanden sind, und hinterher, ob sie verschwunden sind.

``` text
root@127.0.0.1:~# /opt/bin/sqlite /raid/data/module/cfg/module.db "SELECT * FROM module WHERE name = 'Mailserver'"
Mailserver|2.00.02|Mail Server|No||md_mailServer.png|User|www/index.htm|User

root@127.0.0.1:~# /opt/bin/sqlite /raid/data/module/cfg/module.db "DELETE FROM module WHERE name = 'Mailserver'"

root@127.0.0.1:~# /opt/bin/sqlite /raid/data/module/cfg/module.db "SELECT * FROM module WHERE name = 'Mailserver'"
```

Klappt das Löschen, solltet ihr nach dem Ausführen der Delete-Anweisung eine kleine Verzögerung bemerken.

``` text
root@127.0.0.1:~# /opt/bin/sqlite /raid/data/module/cfg/module.db "SELECT * FROM mod WHERE module = 'Mailserver'"
Mailserver|1|type|Install
Mailserver|1|ModuleRDF|Install
Mailserver|1|ModuleRDFVer|1.0.0
Mailserver|1|Name|Mail Server
Mailserver|1|Version|2.00.02
Mailserver|1|Description|Mail Server
Mailserver|1|Key|Mailserver
Mailserver|1|Authors|Davide Libenzi
Mailserver|1|Thanks|XMail by Davide Libenzi
Mailserver|1|WebUrl|http://www.xmailserver.org/Readme.txt
Mailserver|1|UpdateUrl|
Mailserver|1|Reboot|No
Mailserver|1|Icon|md_mailServer.png
Mailserver|1|Mode|User
Mailserver|1|HomePage|www/index.htm
Mailserver|1|MacStart|
Mailserver|1|MacEnd|
Mailserver|1|Show|0
Mailserver|1|Publish|1
Mailserver|1|Login|1
Mailserver|1|UI|User
Mailserver|4|type|NAS
Mailserver|4|TargetNas|Thecus
Mailserver|4|NasProtol|N7700
Mailserver|4|NasVersion|5.00.00.12
Mailserver|5|type|NAS
Mailserver|5|TargetNas|Thecus
Mailserver|5|NasProtol|N5200
Mailserver|5|NasVersion|5.00.00.12
Mailserver|6|type|NAS
Mailserver|6|TargetNas|Thecus
Mailserver|6|NasProtol|N4100PRO
Mailserver|6|NasVersion|5.00.00.12
Mailserver|8|type|DependCom
Mailserver|8|DependName|MySQL_5
Mailserver|8|DependVer|2.0.0
Mailserver|8|DependUrl|

root@127.0.0.1:~# /opt/bin/sqlite /raid/data/module/cfg/module.db "DELETE FROM mod WHERE module = 'Mailserver'"

root@127.0.0.1:~# /opt/bin/sqlite /raid/data/module/cfg/module.db "SELECT * FROM mod WHERE module = 'Mailserver'"
```

Sind beide Tabellen bereinigt, solltet ihr das NAS neu starten.

**Fazit**

Bei mir schlug das Mail-Server-Modul fehl, weil ich vorher das MySQL-Modul nicht installiert hatte. Leider brach die Installation irgendwo in der Mitte ab und hinterließ einige Einträge in der Datenbank, ohne dass die Dateien in die entsprechenden Verzeichnisse kopiert worden waren. Daher fehlte das Skript **uninstall.sh**, um das kaputte Modul loszuwerden. Da man das Modul über die Oberfläche des Thecus weder neu installieren noch wegen des fehlenden Skripts deinstallieren kann, lässt sich ohne Wissen über die Interna des Servers wenig ausrichten. Mit den oben genannten Schritten sollten sich die meisten Module wieder freibekommen lassen, solange man das SSH-Modul auf dem NAS installieren kann.
