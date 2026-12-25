---
title: "Einen unbekannten Raspberry Pi im Netzwerk finden"
date: 2016-01-30 22:58:48
tags: ["raspberry", "internet", "ipv4", "linux"]
description: "Nur ein kurzer Tipp: Habt ihr einen neuen Raspberry Pi (oder wahrscheinlich jedes andere Gerät) eingerichtet, dessen Adresse ihr nicht kennt, könnt ihr mit dem Befehl arp einfach …"
---

Nur ein kurzer Tipp: Habt ihr einen neuen Raspberry Pi (oder wahrscheinlich jedes andere Gerät) eingerichtet, dessen Adresse ihr nicht kennt, könnt ihr mit dem Befehl *arp* einfach eure Nachbarschaft erkunden.

Der Aufruf

``` text
arp -a
```

nutzt das ARP-Protokoll und liefert einige interessante Informationen über Geräte in eurem Netzwerk.

![arp -a](/assets/img/blog/2016/01/arp-a.webp)

In meinem Fall erfuhr ich so, dass der neu installierte Raspberry Pi die IPv4-Adresse 192.168.0.82 bekommen hatte.
