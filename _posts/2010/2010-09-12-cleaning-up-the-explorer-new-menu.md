---
title: "Das 'Neu'-Menü im Explorer aufräumen"
date: 2010-09-12 11:18:20
tags: ["tools", "windows"]
description: "Wer seinen Windows-Rechner eine Weile benutzt, installiert unweigerlich jede Menge Software. Gerade auf Entwicklerrechnern sammeln sich viele Anwendungen und Tools für Arbeit und …"
---

Wer seinen Windows-Rechner eine Weile benutzt, installiert unweigerlich jede Menge Software. Gerade auf Entwicklerrechnern sammeln sich viele Anwendungen und Tools für Arbeit und Evaluation an. Dies ist der erste Artikel einer Reihe darüber, wie man seinen Windows-Rechner aufräumt und seinen persönlichen Workflow optimiert.

Tools, die eine bestimmte Dateierweiterung unterstützen, ergänzen manchmal das Untermenü 'Neu' im Windows Explorer. In meinem Fall sind es derzeit etwa 20 Einträge, von denen ich nur zwei oder drei regelmäßig verwende. Die meisten rühre ich kaum an. Um das Rauschen zu reduzieren und den eigenen Workflow zu beschleunigen, möchte man einige davon loswerden und andere umbenennen. Alle Office-Dokumente tragen z. B. das Präfix 'Microsoft', obwohl man sie vielleicht nur als 'Word Document' oder 'Excel Document' sehen möchte.

![Insert New Menu](/assets/img/blog/2010/09/menu.png)

Um diese Einträge zu ändern, würde man letztlich den Registrierungs-Editor verwenden. Jeder Eintrag hat in der Registry einen eigenen Schlüssel unter:

``` text
HKEY_CLASSES_ROOT.[fileExtension]ShellNew
```

Diese Liste zu pflegen ist jedoch recht zeitaufwendig und macht überhaupt keinen Spaß. Nach etwas Recherche fand ich ein sehr schönes Freeware-Tool namens [ShellMenuNew](http://www.nirsoft.net/utils/shell_menu_new.html) von [NirSoft](http://www.nirsoft.net/), das einem die Arbeit abnimmt. Es ist klein, muss nicht installiert werden und kann sofort verwendet werden.

![ShellMenuNew](/assets/img/blog/2010/09/SNAGHTML1d2a694.webp)

Per Rechtsklick auf einen Eintrag wählt man 'Disable Selected Menu Items'. Öffnet man danach das Untermenü 'Neu' im Windows Explorer, sieht es deutlich aufgeräumter aus.

Falls ihr es euch anders überlegt, könnt ihr ShellMenuNew jederzeit wieder starten und die Dateierweiterungen erneut aktivieren. Auf meinem Windows 7 x64 funktionierte das Tool einwandfrei. Laut Website des Autors sollte es auch unter Windows 2000, Windows XP, Windows Server 2003/2008 und Windows Vista laufen. Damit ist diese Aufgabe erledigt, das Umbenennen der Einträge steht noch aus.

![Modified Windows Explorer 'New' File Menu](/assets/img/blog/2010/09/SNAGHTML1d344a7.png)

Auch hier hilft ein kleines Freeware-Tool. Der [Default Programs Editor](http://defaultprogramseditor.com/) bietet Funktionen, um Dateityp-, Autoplay- und Standardprogrammeinstellungen zu bearbeiten. Auch dieses Tool lässt sich ohne Installation sofort verwenden.

![Default Programs Editor](/assets/img/blog/2010/09/SNAGHTML1d5a6f2.png)

Mit dem Default Programs Editor lassen sich alle Arten von Zuordnungen für Dateierweiterungen einfach ändern. Unter 'File Type Settings' wählt man 'Description', sucht nach dem Dateityp, den man umbenennen möchte, und ändert schließlich dessen Beschreibung.

Mit diesen beiden Tools lässt sich das Rauschen in der Arbeitsumgebung verringern, ohne von Hand in der Registry herumzuhacken.
