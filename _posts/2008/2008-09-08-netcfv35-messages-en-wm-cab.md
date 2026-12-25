---
title: "NETCFv35.Messages.EN.wm.cab!?"
date: 2008-09-08 12:49:47
tags: [".net", "microsoft", "troubleshooting"]
description: "Heute bin ich bei der Entwicklung einer Anwendung für Windows Mobile 6.1 auf eine ziemlich lästige Fehlermeldung gestoßen."
---

Heute bin ich bei der Entwicklung einer Anwendung für Windows Mobile 6.1 auf eine ziemlich lästige Fehlermeldung gestoßen.

> *"An error message is available for this exception but cannot be displayed because these messages are optional and are not currently installed on this device. Please install ‘NETCFv35.Messages.EN.wm.cab’ for Windows Mobile 5.0 and above or  ‘NETCFv35.Messages.EN.cab’ for other platforms. Restart the application to see the message."*

Die benötigten Dateien liegen unter *C:Program Files (x86)Microsoft.NETSDKCompactFrameworkv3.5 WindowsCEDiagnostics*, vorausgesetzt, das [Windows Mobile SDK](http://www.microsoft.com/downloads/details.aspx?familyid=06111A3A-A651-4745-88EF-3D48091A390B&displaylang=en) ist installiert. Ich habe die Datei *NETCFv35.Messages.EN.wm.cab* auf mein Gerät kopiert und die Installation gestartet. So weit funktionierte alles, bis dieselbe Exception erneut auftauchte.

Mit dem .NET CF Logger aus den [Power Toys for .NET Compact Framework 3.5](http://www.microsoft.com/Downloads/thankyou.aspx?familyId=c8174c14-a27d-4148-bf01-86c2e0953eab&displayLang=en) konnte ich es auf den folgenden Fehler eingrenzen:

> *"Failed to load \[System.SR, Version=3.5.0.0, Culture=neutral, PublicKeyToken=969DB8053D3322AC\]"*

Dazu wählt man das Gerät und die gewünschten Logging-Optionen aus. Die Logdateien liegen anschließend im Anwendungsordner auf dem mobilen Gerät.

![.NET CF Logging Options](/assets/img/blog/2008/09/image_4.png)

Mit dieser neuen Information fand ich den [Blogeintrag von Martijn Hoogendoorn](http://blogs.msdn.com/martijnh/archive/2008/01/03/fixing-exception-messages-on-the-net-compact-framework-3-5.aspx). Er war vor einiger Zeit auf dasselbe Problem gestoßen und lieferte eine Lösung für dieses Rätsel. Schaut in die .cab-Datei hinein und seht euch die Datei \_setup.xml an.

![ NETCFv35.Messages.EN.wm.cab \_setup.xml](/assets/img/blog/2008/09/image_6.png)

Entpackt die Datei *SYCCFA~1.001*, benennt sie in *System.SR.dll* um und nehmt sie in euer Projekt auf. Neu bauen, bereitstellen und debuggen, dann sollte es funktionieren.
