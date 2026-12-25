---
title: "powercfg: Ruhezustand unter Vista aktivieren"
date: 2008-01-08 10:01:07
tags: ["windows"]
description: "Heute hat mir Daniel geholfen, ein seit Langem bestehendes Rätsel zu lösen. Aus unbekannten Gründen hatte Vista beschlossen, auf meinem Toshiba m400 den Ruhezustand nicht mehr zu …"
---

Heute hat mir Daniel geholfen, ein seit Langem bestehendes Rätsel zu lösen. Aus unbekannten Gründen hatte Vista beschlossen, auf meinem Toshiba m400 den Ruhezustand nicht mehr zu unterstützen. Was also tun:

Die Eingabeaufforderung starten und Folgendes eintippen

``` text
powercfg -H ON
```

Auf dem Bildschirm sieht man nichts, aber in den erweiterten Energieoptionen tauchen Ruhezustand und hybrider Standbymodus wieder auf.

![Vista Power Options](/assets/img/blog/2008/01/image1.png)

Das ist alles, und schon lässt sich der Rechner wieder in den Ruhezustand schicken.

![Send to Hibernate](/assets/img/blog/2008/01/image_3.png)
