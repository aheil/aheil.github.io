---
title: "Festlegen, welches Terminal Windows Terminal (Preview) öffnet"
date: 2019-08-18 12:54:32
tags: ["windows", "quick tips", "windows terminal"]
description: "Windows Terminal (Preview) nutze ich schon eine ganze Weile. Dabei habe ich immer das Terminal geöffnet und dann einen zweiten Tab mit meiner WSL-Instanz. Macht man das mehrmals …"
---

Windows Terminal (Preview) nutze ich schon eine ganze Weile. Dabei habe ich immer das Terminal geöffnet und dann einen zweiten Tab mit meiner WSL-Instanz. Macht man das mehrmals am Tag, sind das sehr viele unnötige Klicks.

Um das Standardverhalten zu ändern, öffnet die **Settings** (zu finden über den Dropdown-Pfeil rechts neben den Terminal-Tabs).

![](/assets/img/blog/2019/08/image-11.png)

Damit öffnet sich die JSON-Datei mit den Einstellungen. Sucht den Eintrag `defaultProfile` und dann die zugehörige GUID (die Zeichenkette hinter dieser Einstellung) in eurem Dokument.

![](/assets/img/blog/2019/08/image-12.png)

Ändert die GUID in `defaultProfile` auf die eures bevorzugten Terminals.

![](/assets/img/blog/2019/08/image-13.png)

Speichert die Datei, schließt sie und spart euch viele Klicks.
