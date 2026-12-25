---
title: "Indigo-Callbacks"
date: 2005-10-05 22:49:17
tags: ["troubleshooting", ".net", "visual studio"]
description: "Beim Herumspielen mit Indigo habe ich mehrere Stunden mit Duplex-Diensten und -Clients verbracht und bin schließlich auf ein ärgerliches Problem gestoßen. Ich habe zwei …"
---

Beim Herumspielen mit Indigo habe ich mehrere Stunden mit Duplex-Diensten und -Clients verbracht und bin schließlich auf ein ärgerliches Problem gestoßen. Ich habe zwei verschiedene Beispiele ausprobiert, eines aus dem Buch *Programming "Indigo"* und eines aus der [WinFX-SDK-Dokumentation](http://winfx.msdn.microsoft.com/library/en-us/indigo_samples/html/bc5de6b6-1a63-42a3-919a-67d21bae24e0.asp). In beiden Fällen habe ich Stunden damit verbracht, den Code abzutippen, zumal die Beispiele im Buch nicht mehr zum aktuellen Release der WCF passen. Einige Korrekturen waren also nötig. Als beide Beispiele fertig waren, startete ich die Clients, aber sie erhielten keine Antwort vom Dienst. Wer geduldig genug ist (also 5 bis 10 Minuten wartet), bekommt vom Client eine *ChannelConnectException*.

![WCF Channel Exception](/assets/img/blog/2005/10/channelexception.jpg)

Was ist da los? Bindings? Ein Fehler in den XML-Konfigurationsdateien? Die Lösung ist denkbar einfach: Rechtsklick auf die Website im Solution Explorer und *Start Options...* auswählen.

![Start Options...](/assets/img/blog/2005/10/startoptions.jpg)

Die standardmäßig aktivierte Option *NTLM Authentication* deaktivieren und Dienst und Client neu starten.

![NTLM Authentication](/assets/img/blog/2005/10/ntlm.jpg)

Nach dem Neustart von Dienst und Client arbeitet der Client, der Dienst antwortet und die Quick Console zeigt die erwartete Ausgabe:

![Quick Console](/assets/img/blog/2005/10/quickconsole.jpg)
