---
title: "Das verschwundene Fenster von Pretzel Rocks zurückholen"
date: 2020-06-20 07:39:44
tags: ["hacks", "tools"]
description: "Wie ihr vielleicht wisst, nutze ich Pretzel als Musikquelle für meine Streams. Was ihr wahrscheinlich nicht wisst: Aus irgendeinem Grund verschwindet das Playerfenster …"
---

Wie ihr vielleicht wisst, nutze ich [Pretzel](https://www.pretzel.rocks/) als Musikquelle für meine Streams. Was ihr wahrscheinlich nicht wisst: Aus irgendeinem Grund verschwindet das Playerfenster gelegentlich und lässt sich auf keinen meiner Bildschirme zurückholen.

![](/assets/img/blog/2020/06/image-3.webp)

*Das Fenster der Pretzel-App, wie es sein sollte*

Tatsächlich gibt es keinen Weg, das Fenster wieder auf den Bildschirm zu bekommen. Am einfachsten stellt man die Standardposition wieder her, indem man in `%APPDATA%/PretzelDesktop` die Datei `window-state.json` löscht.

![](/assets/img/blog/2020/06/image-2.png)

*Die hier muss weg...*

Achtet darauf, dass Pretzel geschlossen ist, wenn ihr die JSON-Datei löscht. Beim nächsten Start sollte die App ihre Position zurücksetzen.
