---
title: "USB-Probleme von Ubuntu Server auf dem Raspberry 4 beheben"
date: 2019-11-17 18:58:55
tags: ["raspberry", "ubuntu"]
description: "Wer Ubuntu Server auf einem Raspberry 4 mit 4 GB RAM betreiben will, stößt womöglich auf dasselbe Problem wie ich: USB funktioniert überhaupt nicht. Ursache ist ein Kernel-Bug …"
---

Wer Ubuntu Server auf einem Raspberry 4 mit 4 GB RAM betreiben will, stößt womöglich auf dasselbe Problem wie ich: USB funktioniert überhaupt nicht.

Ursache ist ein Kernel-Bug, der nur die 4-GB-Version des Raspberry 4 Model B betrifft. Die Versionen mit 1 und 2 GB funktionieren problemlos.

> The issue has been identified and it’s been found to be a kernel bug with a solution in the works that being tested. In the meantime, you can access to your Raspberry Pi 4 4GB USB ports by limiting the memory to 3GB in */boot/firmware/usercfg.txt* \[...\]<br />

Um den verfügbaren RAM auf 3 GB zu begrenzen, tragt einfach

``` text
total_mem=3072
```

in die *usercfg.txt* ein.

Link: <https://www.cnx-software.com/2019/11/04/raspberry-pi-4-4gb-models-usb-ports-dont-work-on-ubuntu-19-10/>
