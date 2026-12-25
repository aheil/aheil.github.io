---
title: "Sud-o-Visual Studio Code"
date: 2019-07-01 17:31:17
tags: ["hacks", "macos", "visual studio code"]
description: "Es gibt buchstäblich keinen guten Grund, Visual Studio Code unter macOS mit erhöhten Rechten zu starten. Anwendungen unter macOS sind generell nicht dafür ausgelegt, mit sudo zu …"
---

Es gibt buchstäblich keinen guten Grund, Visual Studio Code unter macOS mit erhöhten Rechten zu starten. Anwendungen unter macOS sind generell nicht dafür ausgelegt, mit *sudo* zu laufen. Tut man es doch, kann das unbeabsichtigte Nebenwirkungen haben. So viel zum Haftungsausschluss.

Wer Visual Studio Code unter macOS mit sudo starten will, führt einfach Folgendes aus:

``` text
sudo open /Applications/Visual\ Studio\ Code.app
```

Das ist alles.
