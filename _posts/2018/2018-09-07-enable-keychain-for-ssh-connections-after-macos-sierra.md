---
title: "Schlüsselbund für SSH-Verbindungen ab macOS Sierra aktivieren"
date: 2018-09-07 22:13:47
tags: ["security", "apple", "keychain", "macos", "ssh"]
description: "Wer sich häufig per SSH mit entfernten Servern verbindet, für den kann es lästig sein, immer wieder Passphrasen einzugeben. Solange die Hardware abgesichert ist, kann man …"
---

Wer sich häufig per SSH mit entfernten Servern verbindet, für den kann es lästig sein, immer wieder Passphrasen einzugeben. Solange die Hardware abgesichert ist, kann man überlegen, den macOS-Schlüsselbund auch für SSH-Verbindungen zu aktivieren.

Geht nach **~/.ssh** und öffnet oder erstellt die Datei **config**. Tragt dort einfach Folgendes ein:

``` text
Host *
    UseKeychain yes
```

Wollt ihr den Schlüsselbund nur für einen bestimmten Server aktivieren, ersetzt \* einfach durch euren Hostnamen, etwa foo.com.

Vor macOS Sierra bot macOS einen Dialog zur Eingabe der Passphrase, in dem man auswählen konnte, dass sie gespeichert wird. Aus irgendeinem Grund wurde dieser Dialog entfernt. Dafür wurde die Schlüsselbund-Option [mit macOS 10.12.2 eingeführt](https://developer.apple.com/library/archive/technotes/tn2449/_index.html).
