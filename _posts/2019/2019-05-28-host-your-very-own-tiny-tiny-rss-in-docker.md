---
title: "Das eigene Tiny Tiny RSS in Docker hosten"
date: 2019-05-28 09:57:35
tags: ["projects", "docker", "tt-rss"]
description: "Vor einigen Wochen habe ich mich über das Ende des Google Reader und den Niedergang von RSS- und Atom-Feeds im Web ausgelassen. Ich habe das intensiv genutzt, bis der Google …"
---

Vor einigen Wochen habe ich mich über das Ende des Google Reader und den Niedergang von RSS- und Atom-Feeds im Web ausgelassen. Ich habe das intensiv genutzt, bis der Google Reader eingestellt wurde. Nachdem ich einige gehostete Dienste ausprobiert hatte, wurde ich auf [Tiny Tiny RSS](https://tt-rss.org/) hingewiesen, einen schlanken Feedreader, den man selbst hosten kann.

> Tiny Tiny RSS is a free and open source web-based news feed (RSS/Atom) reader and aggregator

![Tiny Tiny RSS Screenshot](/assets/img/blog/2019/05/1812-shot1-1.webp)

Installation und Update sind allerdings nicht sehr intuitiv und erfordern einige manuelle Schritte. Außerdem braucht man PHP sowie eine MySQL- oder Postgres-Datenbank.

Also suchte ich nach Docker-Containern, aber keines der Images, die ich mir ansah, war einfach einzurichten.

Daher beschloss ich, ein eigenes Image mit einem Hauptziel zu erstellen:

**Tiny Tiny RSS soll einfach einzurichten und zu betreiben sein**

Genau dafür habe ich das [GitHub-Projekt docker-ttrss](https://github.com/aheil/docker-ttrss) angelegt. Um ein normales ttrss zum Laufen zu bringen, checkt einfach das Repository aus und startet die Container.

``` text
git clone https://github.com/aheil/docker-ttrss.git
docker-compose up
```

Damit habt ihr eine Grundinstallation mit je einem Container für NGINX, PHP (ttrss) und Postgres. ttrss erreicht ihr unter `http://locahost:8080`. Anmelden könnt ihr euch mit den Standard-Zugangsdaten:

``` text
Login: admin
Password: password
```

Es ist sehr zu empfehlen, danach das Passwort zu ändern und ein Benutzerkonto anzulegen.

Ich nutze dieses Image bereits täglich und verbessere es weiter Schritt für Schritt. Es nimmt einem die Last ab, die Datenbank einzurichten und zu initialisieren. Wenn ihr es nützlich findet, lasst es mich bitte wissen, indem ihr [ein Issue auf GitHub öffnet](https://github.com/aheil/docker-ttrss/issues).

Tiny Tiny RSS Homepage: <https://tt-rss.org/><br /> GitHub docker-ttrss: <https://github.com/aheil/docker-ttrss/><br /> Docker Hub: <https://hub.docker.com/r/aheilde/ttrss/>
