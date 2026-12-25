---
title: "Einen Docker-Container am Leben halten"
date: 2019-08-31 17:51:48
tags: ["quick tips", "docker"]
description: "Um einen Docker-Container zu debuggen, suchte ich nach einer Möglichkeit, ihn am Laufen zu halten, damit ich ihn untersuchen kann. Im Grunde wollte ich per Bash in den Container …"
---

Um einen Docker-Container zu debuggen, suchte ich nach einer Möglichkeit, ihn am Laufen zu halten, damit ich ihn untersuchen kann.

Im Grunde wollte ich [per Bash in den Container](/blog/log-into-dockerized-mysql), um einige Änderungen zu überprüfen. Nach einigem Herumprobieren fand ich einen einfachen Weg. In meinem Fall war nur das Paket *bash* installiert. Man könnte verschiedene Dienste verwenden, um den Container am Laufen zu halten. Es geht aber auch einfach mit *tail*. Schreibt

``` text
ENTRYPOINT ["tail", "-f", "/dev/null"]
```

in das Dockerfile, und der Container läuft nach dem Start weiter.
