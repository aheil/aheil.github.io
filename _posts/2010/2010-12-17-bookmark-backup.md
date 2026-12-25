---
title: "Lesezeichen sichern"
date: 2010-12-17 17:28:14
tags: ["quick tips", "tools", "web"]
description: "Heute berichtete TechCrunch, dass Yahoo den weit verbreiteten Lesezeichendienst del.icio.us abschaltet. Kurz danach zeigte eine Stellungnahme von Yahoo eine mögliche andere …"
---

Heute berichtete TechCrunch, dass Yahoo den weit verbreiteten Lesezeichendienst [del.icio.us](http://techcrunch.com/2010/12/16/is-yahoo-shutting-down-del-icio-us/) abschaltet. Kurz danach zeigte eine [Stellungnahme von Yahoo](http://blog.delicious.com/) eine mögliche andere Zukunft des Dienstes auf.

> Many of you have read the news stories about Delicious that began appearing yesterday. **We’re genuinely sorry to have these stories appear with so little context** for our loyal users. While we can’t answer each of your questions individually, we wanted to address what we can at this stage and we promise to keep you posted as future plans get finalized.

Wer seine Lesezeichen trotzdem schnell sichern möchte, kann [curl](http://curl.haxx.se/) verwenden und den Tipps von [Martin Koser](http://twitter.com/#!/frogpond) folgen:

``` text
curl --user username:password -o DeliciousBookmarks.xml -O "http://api.del.icio.us/v1/posts/all"
```
