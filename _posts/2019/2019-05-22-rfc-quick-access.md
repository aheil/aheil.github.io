---
title: "Schneller Zugriff auf RFCs"
date: 2019-05-22 13:28:06
tags: ["hack-the-planet", "hacks", "windows", "batch"]
description: "Um Best Practices zu folgen und neue De-facto-Standards zu verstehen und zu lernen, lese ich viele RFCs (Requests for Comments) und beziehe mich oft auf sie. Zum Glück stellt die …"
---

Um Best Practices zu folgen und neue De-facto-Standards zu verstehen und zu lernen, lese ich viele [RFCs (Requests for Comments)](https://en.wikipedia.org/wiki/Request_for_Comments) und beziehe mich oft auf sie. Zum Glück stellt die [IETF eine endlose Liste von RFCs](https://tools.ietf.org/rfc/index) bereit.

Oft muss ich kurz in diese RFCs schauen, während ich in einem Editor oder Konsolenfenster arbeite. Um die Tastatur nicht verlassen zu müssen und den Fokus nicht zu verlieren, verwende ich eine kleine Batch-Datei namens `rfc.bat`, mit der ich sehr schnell auf RFCs zugreifen kann.

![rfc batch file call on cmd.exe](/assets/img/blog/2019/05/rfc_batch3.png)

Das Batch-Skript ruft einfach die RFC-URL der IETF mit der RFC-Nummer als Parameter auf.

`@echo off`<br /> `start https://tools.ietf.org/html/rfc%1 `

Wo auch immer die Batch-Datei liegt, achtet darauf, dass das Verzeichnis im Pfad steht. Ich verwende einen Ordner namens c:\Prg\batch, der über alle meine Computer synchronisiert wird.

Diesen Ansatz habe ich auf eine Reihe manueller Aufgaben übertragen, bei denen Dateien an einem festen Ort geöffnet werden. So nutze ich ein deutlich ausgefeilteres Skript, um Visio-Diagramme anhand von Prozessnummern aus dem SharePoint unserer Firma zu öffnen, statt mich durch einen Haufen Webseiten zu hangeln. Das sind mehr als 500 Dokumente, die nach einem alphanumerischen Muster benannt sind. So sind sie viel einfacher zu finden und zu öffnen.
