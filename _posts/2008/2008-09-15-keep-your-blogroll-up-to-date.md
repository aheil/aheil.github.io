---
title: "Die Blogroll aktuell halten"
date: 2008-09-15 11:07:41
tags: ["how-to"]
description: "Es ist ziemlich lästig, die Blogroll seines Weblogs aktuell zu halten, wenn man Offline-Reader verwendet. Mit RSSBandit und dasBlog gibt es eine recht praktische Lösung. Öffnet …"
---

Es ist ziemlich lästig, die Blogroll seines Weblogs aktuell zu halten, wenn man Offline-Reader verwendet. Mit [RSSBandit](http://www.rssbandit.org/) und [dasBlog](http://www.codeplex.com/dasBlog) gibt es eine recht praktische Lösung. Öffnet zuerst eure dasBlog-Konfiguration und aktiviert die Option 'Enable Config Web Service'.

![Enable Config Web Service](/assets/img/blog/2008/09/image_22.png)

Öffnet nun in RSSBandit den Dialog 'Options' und wählt den Bereich 'Remote Storage'. Aktiviert dort 'Use remote storage', wählt 'dasBlog' aus der Liste und gebt die Anmeldedaten ein. Eure API liegt üblicherweise unter etwas wie http://YouBlog/ConfigEditingService.asmx'.

![RSSBandit Options](/assets/img/blog/2008/09/image_41.png)

Zum Synchronisieren wählt ihr einfach 'Upload Feeds...' oder 'Download Feeds...' im Menü Tools.

![Upload and Download Feeds Option](/assets/img/blog/2008/09/image_fd871498-87a1-447c-a1fd-4231c9cf4a80.png)

Keine Ahnung, warum mir das bisher nicht aufgefallen ist. Mit dieser Option kann ich meine Online-Blogroll nun endlich mit ein paar Mausklicks aktuell halten.

![Sync'ed blogrolls](/assets/img/blog/2008/09/image_ce0a1364-246a-4279-b156-ca8c4edfa8af.png)
