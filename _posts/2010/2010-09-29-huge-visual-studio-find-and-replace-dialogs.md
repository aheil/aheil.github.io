---
title: "Riesige Suchen-und-Ersetzen-Dialoge in Visual Studio"
date: 2010-09-29 07:13:13
tags: ["troubleshooting", "visual studio"]
description: "Jedes Mal, wenn ich in Microsoft Visual Studio 2010 den Dialog Find and Replace (STRG+H) erneut öffnete, wurde er einige Pixel breiter. Ich sah verschiedene Einstellungen in …"
---

Jedes Mal, wenn ich in Microsoft Visual Studio 2010 den Dialog *Find and Replace* (STRG+H) erneut öffnete, wurde er einige Pixel breiter. Ich sah verschiedene Einstellungen in Visual Studio durch, an einen Bug in Visual Studio hatte ich aber überhaupt nicht gedacht.

Schließlich wies mich [Alex Zeitler](http://blog.alexonasp.net/) auf einen Hotfix für dieses Problem hin. Der Knowledge-Base-Eintrag [KB2268081](http://support.microsoft.com/kb/2268081/en-us) erklärt das Problem im Detail. Betroffen sind die folgenden Produkte:

- Microsoft Visual Studio 2010 Shell (Integrated)
- Microsoft Visual Studio 2010 Shell (Isolated)
- Microsoft Visual Studio 2010 Ultimate
- Microsoft Visual Studio 2010 Professional

Wer den Dialog *Find and Replace* häufig verwendet, sollte den [Hotfix von der Connect-Seite](https://connect.microsoft.com/VisualStudio/Downloads/DownloadDetails.aspx?DownloadID=30518) herunterladen und installieren.
