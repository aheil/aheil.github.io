---
title: "So bekommt man die favicon.ico jeder Seite"
date: 2012-10-19 08:20:25
tags: ["hacks", "google", "web"]
description: "Kürzlich musste ich die Datei favicon.ico einer Website abrufen. Da ich die Datei programmatisch verarbeiten und auf einer Website darstellen musste, wäre es recht viel Handarbeit …"
---

Kürzlich musste ich **die Datei *favicon.ico* einer Website abrufen**. Da ich die Datei programmatisch verarbeiten und auf einer Website darstellen musste, wäre es recht viel Handarbeit gewesen, die *.ico*-Datei zu holen und sicherzustellen, dass der Browser sie richtig darstellt. Nach einigem Graben erfuhr ich von einer **geheimen URI**, die wahrscheinlich einmal von Googles Social-Bookmarking-Dienst Google Shared Stuff bereitgestellt wurde. Google Shared Stuff startete 2007 und wurde schon 2009 wieder eingestellt. Diese eine URI scheint aber noch perfekt zu funktionieren, vielleicht weil sie innerhalb von Google weiterhin intensiv genutzt wird.

**Das Geheimnis**

Um die favicon.ico einer beliebigen Seite zu bekommen, verwendet man einfach eine URI nach folgendem Muster:

``` text
http://www.google.com/s2/favicons?domain=www.example.org
```

Diese URI liefert dann folgendes Bild: ![Image retrieved using http://www.google.com/s2/favicons?domain=www.example.org](http://www.google.com/s2/favicons?domain=www.example.org)

**So funktioniert es**

Einige weitere Beispiele:

- Facebook ![](http://www.google.com/s2/favicons?domain=www.facebook.com)
- TechCrunch ![](http://www.google.com/s2/favicons?domain=www.techcrunch.com)
- aheil blog ![](http://www.google.com/s2/favicons?domain=www.aheil.de)
- Google ![](http://www.google.com/s2/favicons?domain=www.google.com)
- dotnetpro Magazin ![](http://www.google.com/s2/favicons?domain=www.dotnetpro.de)
- heise.de ![](http://www.google.com/s2/favicons?domain=www.heise.de)
- Google+ ![](http://www.google.com/s2/favicons?domain=plus.google.com)

Die meisten Seiten legen ihre *favicon.ico* direkt im Wurzelverzeichnis der Website ab, andere wie Google nicht. Das Plus-Icon von Google findet man etwa unter

*https://ssl.gstatic.com/s2/oz/images/faviconr2.ico*

Zwar ist es wahrscheinlich kein Problem, die *favicon.ico* über die Standard-URI abzurufen, die geheime URI bietet aber einen großen Vorteil: **Man bekommt das Icon als schöne PNG-Datei in 16x16 Pixeln**, die sich sofort in jedem *\<img\>*-Tag darstellen lässt.

**Das Risiko**

Wie immer, wenn man [auf einem Google-Dienst aufbaut, wie ich es schon getan habe](/blog/cross-domain-mash-up-using-google-feed-api), kann er morgen ohne Ankündigung verschwinden und die eigene Seite mit jeder Menge 404-Fehlern zurücklassen. Schlimmer noch: Da es für diese URI offenbar keinen offiziellen Support gibt, wird es weder eine Ankündigung noch eine Übergangsfrist bis zur Abschaltung geben, [wie bei anderen Diensten wie Feedburner](/blog/feddburner-burnout).
