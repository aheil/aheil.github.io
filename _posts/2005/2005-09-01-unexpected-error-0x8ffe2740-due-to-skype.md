---
title: "Unerwarteter Fehler 0x8ffe2740 wegen Skype"
date: 2005-09-01 11:49:12
tags: ["troubleshooting", "windows"]
description: "Der IIS will nicht mehr starten. Immerhin findet sich in der Microsoft Knowledge Base ein Hinweis zu diesem Problem. Zuerst dachte ich, es könnte an all dem Beta-Kram von WinFX …"
---

Der IIS will nicht mehr starten. Immerhin findet sich in der Microsoft Knowledge Base ein [Hinweis zu diesem Problem](http://support.microsoft.com/default.aspx?scid=kb;en-us;816944). Zuerst dachte ich, es könnte an all dem Beta-Kram von WinFX und Indigo liegen, den ich auf meiner Maschine installiert habe. Schließlich fand ich den Grund: Skype hatte sich Port 80 geschnappt. Nachdem ich Skype beendet hatte, ließ sich der IIS wieder starten.

![Unexpected Error 0x8ff...](/assets/img/blog/2005/09/0x8ff.jpg)
