---
title: "Google Calendar Sync mit Microsoft Outlook unter Windows 7"
date: 2010-01-16 15:35:58
tags: ["troubleshooting", "tools", "web"]
description: "Einer urbanen Legende zufolge läuft Google Calendar Sync nicht unter Windows 7. Tatsächlich fragt Google Calendar Sync, wenn man der Installationsanleitung folgt, zuerst nach den …"
---

Einer urbanen Legende zufolge läuft [Google Calendar Sync](http://www.google.com/support/calendar/bin/answer.py?answer=98563) nicht unter Windows 7. Tatsächlich fragt Google Calendar Sync, wenn man der [Installationsanleitung](http://www.google.com/support/calendar/bin/answer.py?hl=en&answer=89955) folgt, zuerst nach den Zugangsdaten und scheitert dann an der Verbindung zum Google Calendar. Im Folgenden findet ihr eine Lösung für Google Calendar Sync mit Microsoft Outlook 2007 auf einem Windows-7-System, nach dem Motto "läuft auf meiner Maschine".

![Google Calendar Sync 0.9.3.5](/assets/img/blog/2010/01/image_f11ff794-19ab-42e0-a5f3-76091cd1b43d.png)

Nach dem Speichern versucht Google Calendar Sync, eine Verbindung herzustellen, scheitert aber mit dem Fehler 2006. Dazu gibt es kaum Informationen, abgesehen von etlichen frustrierten Nutzern, die darüber schimpfen, und einigen Aussagen, dass die aktuelle Version (0.9.3.5) unter Windows 7 noch nicht unterstützt wird.

![Google Calendar Sync Error 2006](/assets/img/blog/2010/01/image_6.png)

In diesem Fall betreiben wir Google Calendar Sync sogar auf einem 64-Bit-System mit Windows 7. Beendet Google Calendar Sync, bevor ihr weitermacht. Öffnet zuerst ein Explorer-Fenster und navigiert zu *C:Program Files (x86)GoogleGoogle Calendar Sync* bzw. auf einem 32-Bit-System zu *C:Program FilesGoogleGoogle Calendar Sync*.

![GoogleCalendarSync.exe](/assets/img/blog/2010/01/image_63dba32a-2386-40d5-9fd0-9ec8826995a2.png)

Klickt mit rechts auf *GoogleCalendarSync.exe* und wählt *Properties*. Öffnet den Reiter *Compatibility*, aktiviert *Run this program in compatibility mode for* und wählt *Windows Vista (Service Pack 2)* aus der Liste. Klickt auf *OK* und startet Google Calendar Sync über das Desktop-Icon oder das Startmenü neu.

![GoogleCalndarSync.exe Properties - Compatibility Tab](/assets/img/blog/2010/01/image_dce7dca7-1cc9-485b-afc4-6e9477af480b.png)

Nach dem Neustart lässt sich der Google Calendar problemlos mit Microsoft Outlook 2007 synchronisieren, sogar unter 64-Bit-Windows 7.

![Google Calendar Sync running on Windows 7](/assets/img/blog/2010/01/image_ac729268-7c88-49e1-8656-88c8eed188e3.png)

Der Kompatibilitätsmodus von Windows ist eine großartige Funktion für ältere Programme, die noch nicht oder nie mehr an die neueste Windows-Version angepasst werden. Seit Windows 7 werden sogar noch mehr Modi (einschließlich Windows Server) bis zurück zu Windows 95 unterstützt. Die Anzahl der Versionen hängt von der verwendeten Windows-7-Edition ab, der Vista- und der XP-Modus sollten aber immer verfügbar sein.
