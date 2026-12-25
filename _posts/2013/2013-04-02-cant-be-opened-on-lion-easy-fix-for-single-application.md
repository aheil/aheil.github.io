---
title: "„Can't Be Opened“ unter Lion: einfache Lösung für einzelne Anwendungen"
date: 2013-04-02 20:32:21
tags: ["troubleshooting", "apple"]
description: "Nach der Installation von Eclipse unter Mac OS X bekam ich ständig die Meldung, der Entwickler der App sei nicht identifiziert und die App könne nicht gestartet werden."
---

Nach der Installation von Eclipse unter Mac OS X bekam ich ständig die Meldung, der Entwickler der App sei nicht identifiziert und die App könne nicht gestartet werden.

![Can't be openend...](/assets/img/blog/2013/04/eclipse11.png)

Besser, als Gatekeeper abzuschalten, und weniger lästig, als die App jedes Mal mit gedrückter CTRL-Taste anzuklicken, ist einfach dieser Befehl:

``` text
xattr -d com.apple.quarantine /applications/eclipse/eclipse.app
```

Und das ganz ohne Nebenwirkungen auf die Sicherheitseinstellungen...
