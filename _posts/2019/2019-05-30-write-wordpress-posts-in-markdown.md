---
title: "WordPress-Beiträge in Markdown schreiben"
date: 2019-05-30 09:39:05
tags: ["blog-o-sphere", "wordpress", "markdown"]
description: "Seit Kurzem schreibe ich auf meinem Laptop ziemlich viel in reinem Markdown. Das ist praktisch, wenn ich die Informationen auf eine Webseite oder in andere Dokumente übernehmen …"
---

Seit Kurzem schreibe ich auf meinem Laptop ziemlich viel in reinem Markdown. Das ist praktisch, wenn ich die Informationen auf eine Webseite oder in andere Dokumente übernehmen will. Auch ein Versionsverwaltungssystem wie Git ist mit Markdown viel bequemer. Daher suchte ich nach einer Möglichkeit, auch meine Blogartikel in Markdown zu schreiben.

#### Der Ansatz mit Jetpack

Mit Jetpack kann man die Markdown-Syntax im WordPress-Editor aktivieren. Geht dazu zu `Jetpack`and then select `Writing`.

![](/assets/img/blog/2019/05/image-8.png)

Scrollt nach unten und schaltet `Write posts or pages in plain-text Mardown syntax` ein.

![](/assets/img/blog/2019/05/image-9.png)

#### Markdown in Kommentaren

Zusätzlich könnt ihr Markdown für Kommentare aktivieren, unter `Diskussion` section by toggling `Enable Mardown use for comments`.

![](/assets/img/blog/2019/05/image-10.png)

Öffnet ihr nun den WordPress-Editor, merkt ihr, dass Markdown noch immer nicht unterstützt wird. Um Markdown zu nutzen, muss man einen Block vom Typ `Markdown` hinzufügen. Und hier kommt der Nachteil.

![](/assets/img/blog/2019/05/image-11.png)

#### Der Nachteil

Zwar kann man nun im Block Markdown schreiben, hat am Ende aber eine Mischung verschiedener Blocktypen im Editor. So hat mir Markdown nicht sehr geholfen, das Schreiben von Blogartikeln zu vereinfachen.

![](/assets/img/blog/2019/05/image-12.png)

#### Fazit

Markdown-Unterstützung lässt sich in WordPress zwar leicht nachrüsten, ist aber eher unbefriedigend. Mir schwebt etwas anderes vor, wofür ich etwas tiefer graben muss, denn ich will

- Blogartikel offline in Markdown-Syntax schreiben
- sie einschließlich der Bilder in ein Git-Repository pushen
- und sie in WordPress veröffentlichen.

Wahrscheinlich gibt es dafür Lösungen, die ich noch nicht gefunden habe.
