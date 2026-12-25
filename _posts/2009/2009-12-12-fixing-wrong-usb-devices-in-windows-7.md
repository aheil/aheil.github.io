---
title: "Falsch erkannte USB-Geräte unter Windows 7 reparieren"
date: 2009-12-12 22:12:06
tags: ["troubleshooting", "gadgets", "hacks", "windows"]
description: "Wird ein USB-Gerät unter Windows 7 nicht erkannt, gibt es möglicherweise eine einfache Lösung. So wird zum Beispiel der MSI USB 2.0 All IN 1 Card Reader aka MSI StarReader unter …"
---

Wird ein USB-Gerät unter Windows 7 nicht erkannt, gibt es möglicherweise eine einfache Lösung. So wird zum Beispiel der MSI USB 2.0 All IN 1 Card Reader aka [MSI StarReader](http://www.msi.com/index.php?func=proddesc&maincat_no=132&prod_no=634) unter Windows 7 als *eHome Infrared Receiver (USBCIR)* erkannt. Unter Windows Vista und sogar unter den Vorabversionen von Windows 7 funktioniert das Gerät bestens. Mit der endgültigen Version von Windows 7 leider nicht mehr.

![MSI USB 2.0 All IN 1 Card Reader ](/assets/img/blog/2009/12/msi_3a0ab7e2-11e7-4551-af3f-f83b7cb2fa4c.png)Ein kurzer Blick in den *Device Manager* zeigt, dass das Gerät als *eHome Infrared Receiver (USBCIR)* erkannt wird. Beim ersten Anschließen gibt Windows 7 keinerlei Hinweis, dass die Treiberinstallation fehlgeschlagen oder das Gerät nicht einsatzbereit ist. Es funktioniert einfach nicht.

![Device Manager](/assets/img/blog/2009/12/image_b1a258cf-da97-414a-85d0-2aa3ab0b5741.png)

Das scheint ein [bekanntes Problem](http://forum-en.msi.com/index.php?topic=129426.0) zu sein, man muss aber nicht auf ein Update von Microsoft warten. Die Lösung ist, [das Gerät von Hand auszuwählen](http://social.technet.microsoft.com/Forums/en-US/w7itprohardware/thread/ef806129-980d-46f8-9968-d667859b68e0).

1.  Den *Device Manager* starten
2.  Mit rechts auf den Eintrag *eHome Infrared Receiver (USBCIR)* klicken
3.  *Update Driver Software* wählen
4.  *Browse my computer for driver software* wählen
5.  *Let me pick from a list of device drivers on my computer* wählen
6.  Sicherstellen, dass *Show compatible hardware* aktiviert ist
7.  Das USB Composite Device auswählen, fertig

![Show compatible hardware](/assets/img/blog/2009/12/image_189ffae4-a47b-43df-a7e6-122de2e7cb7a.png)

Nach ein paar Sekunden sollte der Treiber installiert und das Gerät einsatzbereit sein.

![Driver Software Installation](/assets/img/blog/2009/12/image_2c20914d-8169-426c-b2a2-9c62238af453.png)
