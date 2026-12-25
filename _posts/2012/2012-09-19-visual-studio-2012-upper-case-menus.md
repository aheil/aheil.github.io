---
title: "Großgeschriebene Menüs in Visual Studio 2012"
date: 2012-09-19 07:27:59
tags: ["hacks", "how-to", "visual studio"]
description: "Ich bin wahrscheinlich der Letzte in der .NET-Community, der herausgefunden hat, wie man die durchgehend großgeschriebenen Menüs im Metro-Design von Visual Studio 2012 abschaltet. …"
---

Ich bin wahrscheinlich der Letzte in der .NET-Community, der herausgefunden hat, wie man die durchgehend großgeschriebenen Menüs im Metro-Design von Visual Studio 2012 abschaltet. Bisher hatte ich kaum Gelegenheit, mit Dev11 zu arbeiten, daher störte mich das neue Design nicht allzu sehr. Nach ein paar Stunden mit der neuen IDE nervten mich die neuen Menüs in Großbuchstaben aber gewaltig.

![Visual Studio 2012 Upper Case Menus](/assets/img/blog/2012/09/uppercase1.jpg)

Offenbar hat Richard Blanks als Erster [herausgefunden](http://www.richard-banks.org/2012/06/how-to-prevent-visual-studio-2012-all.html), wie man die Großbuchstaben in den Menüs von VS 2012 abschaltet, sodass sie wieder schön in normaler Schreibweise erscheinen.

![Visual Studio 2012 Capitalized Menus](/assets/img/blog/2012/09/capitalized1.jpg)

Da ich Dinge gern automatisiere, wenn es geht, und ungern mit dem Registrierungs-Editor herumfummle, habe ich den zu ändernden Registry-Schlüssel in ein kleines Skript gepackt. Einfach in .reg umbenennen und die Datei doppelklicken.

``` text
Windows Registry Editor Version 5.00
[HKEY_CURRENT_USER\Software\Microsoft\VisualStudio\11.0\General]
"SuppressUppercaseConversion"=dword:1
```

Wer die Datei von Hand anlegt, sollte daran denken, sie [in ANSI-Kodierung zu speichern](http://crmdev.wordpress.com/2010/10/04/the-specified-file-is-not-a-registry-script-how-encoding-can-ruin-your-morning/), da Unicode-Skripte überhaupt nicht zusammengeführt werden.
