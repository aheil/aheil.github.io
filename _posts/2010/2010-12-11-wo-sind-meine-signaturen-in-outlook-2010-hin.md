---
title: "Wo sind meine Signaturen in Outlook 2010 hin"
date: 2010-12-11 11:53:11
tags: ["troubleshooting", "microsoft", "tools"]
description: "Ein anscheinend weit verbreitetes Problem mit Outlook 2010 scheint eine Fehler mit dem Signatur-Editor Signatures & Stationary zu sein, der es eigentlich ermöglicht …"
---

Ein anscheinend weit verbreitetes Problem mit Outlook 2010 scheint eine Fehler mit dem Signatur-Editor *Signatures & Stationary* zu sein, der es eigentlich ermöglicht Signatur-Dateien für E-Mails zu erstellen und zu verwalten. Der Editor öffnet sich nicht und der Benutzer kann daher keine Signaturen anlegen oder gar auswählen. Speziell für den [Geschäftsverkehr sind Signaturen](http://de.wikipedia.org/wiki/Signatur_%28E-Mails_im_Gesch%C3%A4ftsverkehr%29) jedoch unerlässlich. Dabei gibt es grundsätzlich zwei Wege an den Dialog zu gelangen.

In einer Nachricht kann über die Schaltfläche *Signatures / Signatures…* der Editor geöffnet werden.

![Signaturen in Outlook 2010 aus Mails bearbeiten](/assets/img/blog/2010/12/snaghtmld21d7ec1.png)

Alternativ kann dies auch über das Backstage von Outlook unter dem Menüpunkt *File / Options / Mail / Signatures …* geschehen.

![Signaturen in Outlook 2010 aus den Einstellungen bearbeiten](/assets/img/blog/2010/12/snaghtmld258a591.png)

Aus unerklärlichen Gründen kann es nun passieren, dass trotz wiederholtem Betätigen der Schaltflächen nichts passiert. Es erscheint kein Dialog, keine Fehlermeldung kein Nichts. Warum? Man weiß es nicht. Muss die Signatur bei jedem Geschäftsbrief von Hand eingefügt werden, steigt der Frustfaktor recht schnell an und Outlook fällt schnell in Ungnade.

Überwiegend lässt sich dieses Phänomen auf Systemen mit einer **64-Bit-Version von Windows 7** und einer **32-Bit-Version von Office 2010** beobachten. Lösen lässt sich das [Problem](http://social.answers.microsoft.com/Forums/en-US/officeprog/thread/3fe33c2a-7bcf-42d5-900a-454eb9db8f6a) mit wenigen Handgriffen.

Zunächst öffnet man den Registry Editor (regedit.exe) und navigiert zu

``` text
HKEY_LOCAL_MACHINESOFTWAREClassesWow6432NodeCLSID{0006F03A-0000-0000-C000-000000000046}LocalServer32
```

hier ersetzt man den Wert für Schlüssel *Default* den Wert

``` text
C:Program Files (x86)Microsoft OfficeOffice14Outlook.exe
```

ein. Nun wiederholt man das gleiche für

``` text
HKEY_LOCAL_MACHINESOFTWAREClassesCLSID{0006F03A-0000-0000-C000-000000000046}LocalServer32
```

Nach einem Neustart von Outlook sollte dann der Dialog zum Editoren von Signaturen ohne Widersprüche starten und das Wochenende ist gerettet.

![Signatures & Stationary Dialog von Outlook 2010](/assets/img/blog/2010/12/snaghtmld36e5831.png)
