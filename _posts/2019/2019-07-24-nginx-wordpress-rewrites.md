---
title: "WordPress-Rewrites mit NGINX"
date: 2019-07-24 20:56:25
tags: ["how-to", "quick tips", "web"]
description: "Nach dem Umzug meines Blogs auf die neue Domain try-catch-finally.net blieb ein großes Problem offen: Suchmaschinen. Google, Bing, DuckDuckGo und wie sie alle heißen haben ihre …"
---

Nach dem Umzug meines Blogs auf die neue Domain [try-catch-finally.net](https://www.hack-the-planet.net/) blieb ein großes Problem offen: Suchmaschinen. Google, Bing, DuckDuckGo und wie sie alle heißen haben ihre Indizes. Wenn ihr auf eines der Suchergebnisse klickt, sollt ihr natürlich auf der richtigen Seite landen.

Mit NGINX genügen dafür ein paar Zeilen. Im Abschnitt `location` kann man auf Pfadsegmente prüfen und eine Rewrite-Regel anwenden.

Den Trick erledigen die beiden Parameter `$1` und `$1`. While the `$1` is the content in the first paratheses, `$2` ist der Rest des Pfadsegments aus eurem Request, der in der zweiten Klammer steht. Nachdem ich dieses Muster verstanden hatte, war die folgende Regel leicht zu schreiben.

``` text
server {   
  ...   
  location location ~ /(2004|2005|2006|2007|2008|2009|2010|2011|2012|2013|2014|2018|2019|feed|comments|tag|author|category)/(.*) {
    return 301 https://www.hack-the-planet.net/$1/$2;     
  }   
  ... 
}
```

Der Request wird nicht nur weitergeleitet, der Client erhält auch den [HTTP-Statuscode 301](https://en.wikipedia.org/wiki/HTTP_301). So stehen die Chancen gut, dass Suchmaschinen von der Änderung dieser URL erfahren.
