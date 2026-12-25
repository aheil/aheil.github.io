---
title: "Schnellstart mit AWStats und IIS 7"
date: 2009-08-30 14:06:40
tags: ["tools", "web", "windows"]
description: "AWStats ist ein kostenloses, Perl-basiertes Analysewerkzeug für Logdateien. Um auf einem Windows Server 2008 mit IIS 7 schnell Ergebnisse zu bekommen, sind nur wenige Schritte …"
---

[AWStats](http://awstats.sourceforge.net/) ist ein kostenloses, Perl-basiertes Analysewerkzeug für Logdateien. Um auf einem Windows Server 2008 mit IIS 7 schnell Ergebnisse zu bekommen, sind nur wenige Schritte nötig. In der AWStats-Dokumentation sind sie schlecht beschrieben und erfordern etwas Recherche. Dieser Beitrag zeigt, wie ihr AWStats mit IIS 7 in wenigen Minuten einrichtet.

1.  Installiert Perl, z. B. [ActivePerl](http://www.activestate.com/activeperl/). Es gibt 32-Bit- und 64-Bit-Versionen. Stellt sicher, dass Perl in der Umgebungsvariablen PATH steht. Der ActivePerl-Installer bietet diese Option normalerweise bei der Installation an.
2.  Installiert [AWStats](http://awstats.sourceforge.net/). Merkt euch den Installationspfad. Die Pfade unten beziehen sich auf den Installationsordner von AWStats. In diesem Beispiel verwenden wir c:awstats.
3.  Startet das Konfigurationsskript unter **c:\awstatstoolsawstats_configration.pl**. Folgt den Anweisungen auf dem Bildschirm. Das Skript legt in **c:\awstatswwwrootcgi-bin** eine Standardkonfiguration an, z. B. **awstats.www.example.org.config**. Der Name **www**.**example.org** hängt davon ab, welchen Site-Namen ihr beim Ausführen des Skripts angegeben habt. Auf die Frage nach dem Pfad des Apache-Webservers gebt **none** ein.![AWStats Configuration File](/assets/img/blog/2009/08/image_2.png)
4.  Öffnet die Konfigurationsdatei **awstats.www.example.org.config** mit einem Texteditor eurer Wahl.
5.  AWStats unterstützt den IIS bereits, die Konfigurationsdatei muss aber angepasst werden. Ändert zuerst den Eintrag **LogFile.** Die Logdateien des IIS liegen meist unter **c:inetpublogsLogFilesW3SVCNNN**, wobei NNN für jede Website, für die der IIS Logdateien anlegt, eine andere Nummer ist. Ändert den Eintrag in **LogFile=”c:awstatstoolslogresolvemerge.pl c:inetpublogsLogFilesW3SVC1\*.log \|”** Damit werden alle Logdateien zusammengeführt, die der IIS für eine Site anlegt. Passt die Pfade an eure Installation und die gewünschten Logordner an.
6.  In der Konfigurationsdatei lässt sich das **LogFormat** zwar auf IIS stellen (LogFormat=2), die Logeinträge einer Standardinstallation des IIS 7 passen aber nicht dazu. Die AWStats-Dokumentation empfiehlt, die Einstellungen des IIS zu ändern. Diese Änderung wirkt erst nach einem Neustart der Website und nur für Einträge ab diesem Zeitpunkt. Wer die Logs der letzten 12 Monate mit den ursprünglichen Einstellungen auswerten will, hat davon also nichts. Damit AWStats mit dem Standard-Logformat des IIS 7 funktioniert, ändert **LogFormat** in **LogFormat=”%time2 %other %method %url %other %query %other %host %other %code % %other %other %bytesd”**
7.  Passt **SiteDomain** und **HostAliases** an eure Site an.
8.  Wechselt nach **c:awstatswwwrootcgi-bin** und startet **awstats.pl -config=www.example.org** Damit wird die Statistikdatenbank für AWStats aufgebaut.
9.  Um eine Ausgabe zu erzeugen, startet **awstats.pl -config=www.example.org –output –staticlinks \> …example_org_stats.html**
10. Beachtet, dass **example_org_stats.html** einen Ordner höher angelegt wird. Überseht ihr das, funktioniert die Ausgabe erst richtig, wenn ihr die Einträge **DirCgi** und **DirIcons** in der Konfigurationsdatei anpasst.
11. Die Ausgabedatei liegt nun in **c:awstatswwwroot**. Um die Berichte im Web oder Intranet anzusehen, könnt ihr ein virtuelles Verzeichnis oder eine Website einrichten.![AWStats Output](/assets/img/blog/2009/08/image_4.png)

Wiederholt die Schritte 3-7 für jede Site, für die ihr Berichte erstellen wollt. Wiederholt die Schritte 8 und 9 jedes Mal, wenn ihr einen neuen Bericht erstellen wollt.
