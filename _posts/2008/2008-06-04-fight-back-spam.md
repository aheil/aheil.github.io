---
title: "SPAM bekämpfen"
date: 2008-06-04 06:38:55
tags: ["tools", "web"]
description: "Seit einigen Tagen scheint es Probleme mit der Akismet-API zu geben. Einige SPAM-Einträge haben den Weg in mein Blog gefunden, ohne dass der Dienst sie überhaupt bemerkt hätte. …"
---

Seit einigen Tagen scheint es Probleme mit der [Akismet](http://akismet.com/)-API zu geben. Einige SPAM-Einträge haben den Weg in mein Blog gefunden, ohne dass der Dienst sie überhaupt bemerkt hätte. Jetzt habe ich beschlossen, [ReverseDOS](http://www.angrypets.com/tools/rdos/) eine Chance zu geben.

![ReverseDOS Homepage](/assets/img/blog/2008/06/image_036f784d-ad43-4f35-956d-d069a38eb560.png)

Das ist ein kleines HttpModule, entwickelt von [Michael K. Campbell](http://blog.angrypets.com/). Mal sehen, was er über ReverseDOS sagt:

> "ReverseDOS is a very simple HttpModule that checks various parts of incoming requests against a list of crap that you don't want pushed on to your site. If ReverseDOS detects a match, it attempts to stall the requesting client for a number of seconds (specified in a .config file). During this loop, which uses virtually no server resources - and only a tiny smidgen of bandwidth, ReverseDOS checks every .3 seconds to see if the client is still connected. If the spammer disconnects, good riddance. If the spammer sticks around, they're finally rewarded with the Response Headers - containing an HTTP 403 - Access Denied Response Code."

Klingt nicht schlecht, oder? Da ich jetzt meinen eigenen Server betreibe, ist es ein Kinderspiel, es zum Laufen zu bringen. Die Installation ist recht einfach: die Dateien und die Konfigurationsdatei kopieren und eine Zeile in die Web.config einfügen. Mit der [Installationsanleitung](http://www.angrypets.com/tools/rdos/install.aspx) war alles in wenigen Minuten eingerichtet. Bisher sieht es so aus, als liefe es problemlos mit dasBlog 2.0. Ich probiere erst einmal die Standardkonfiguration aus, bevor ich etwas hinzufüge.
