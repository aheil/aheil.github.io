---
title: "MAPILab NNTP: Profil zurücksetzen"
date: 2006-08-18 07:37:26
tags: ["troubleshooting", "office"]
description: "Nachdem ich eine Lizenz erhalten und das Outlook-Plug-in MAPILap NNTP neu installiert hatte, war ich etwas frustriert, dass das Plug-in nicht mehr funktionierte. Den Grund fand …"
---

Nachdem ich eine Lizenz erhalten und das Outlook-Plug-in [MAPILap NNTP](http://www.mapilab.com/outlook/nntp/) neu installiert hatte, war ich etwas frustriert, dass das Plug-in nicht mehr funktionierte. Den Grund fand ich schließlich in den Registry-Einstellungen des Tools. Dort war das Konto immer noch deaktiviert, weil ich diese Option [früher](/blog/mapilab-nntp-for-outlook) bei einer Testinstallation gewählt hatte.

![NNTP RegEdit](/assets/img/blog/2006/08/nntp_reg4.webp)

Einfach den Ordner mit dem Namen des deaktivierten Profils löschen. Beim nächsten Start von Outlook erscheint der Assistent des Plug-ins wieder.
