---
title: "LibraryThing-Widget"
date: 2007-07-28 19:42:30
tags: ["web", "hacks", "tools"]
description: "Heute Abend habe ich ein paar Minuten damit verbracht, die CSS-Styles des LibraryThing-Widgets zu überarbeiten."
---

Heute Abend habe ich ein paar Minuten damit verbracht, die CSS-Styles des [LibraryThing-Widgets](http://www.librarything.com/widget) zu überarbeiten.

![LibraryThing Widget](/assets/img/blog/2007/07/librarything_widget6.png)

LibraryThing verwendet die folgenden DIV-Klassen:

``` text
.LTwrapper .LTheader .LTitem .LTprovided
```

LTwrapper gilt für das gesamte Widget, LTheader nur für die Zeile "Random books I have", Ltitem für jedes Buch und .LTprovided schließlich für die Fußzeile "powered by LibraryThing".

Um im Layout etwas flexibler zu sein, solltet ihr die *Kaskadierung* in CSS nutzen und die Klasse .LTitem img definieren, um die Bilder zu positionieren. Das könnte dann so aussehen:

``` text
.LTitem img { float: right; margin: 0px 0px 0px 10px; }
```
