---
title: "Netzwerkausfall-Theater beim Raspi"
date: 2020-01-08 22:40:19
tags: ["hacks", "raspberry"]
description: "Offenbar bin ich bei meinem Raspberry 4 auf ein verbreitetes Problem gestoßen. Nach einer nicht vorhersagbaren Laufzeit funktioniert das WLAN nicht mehr. Und hier ist der Hotfix …"
---

Offenbar bin ich bei meinem Raspberry 4 auf ein verbreitetes Problem gestoßen. Nach einer nicht vorhersagbaren Laufzeit funktioniert das WLAN nicht mehr.

Und hier ist der [Hotfix, ein kleines Skript](https://github.com/ltpitt/bash-network-repair-automation) von [@pitto](https://twitter.com/pitto), das zuerst die Netzwerkkarte neu startet und, falls das nicht hilft, einfach das ganze Gerät:

> This bash script checks for wireless internet connection and, if it is failing, tries to fix it.
>
> [](https://github.com/ltpitt/bash-network-repair-automation#prerequisites)

Es ist einfach und scheint zu funktionieren.

![](/assets/img/blog/2020/01/image-6.png)

Sobald ich Zeit finde, muss ich nur noch etwas Automatisierung schreiben, um es samt passendem Cronjob automatisch auszurollen.

GitHub-Repo: <https://github.com/ltpitt/bash-network-repair-automation>
