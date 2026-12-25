---
title: "Diese Webinhalte will ich unter Yosemite nicht sehen"
date: 2015-01-03 22:57:12
tags: ["how-to", "apple", "hack-the-planet", "hacks", "how-", "linux"]
description: "Seit ein paar Wochen erscheint beim Start meiner Yosemite-Installation diese wirklich nervige Meldung."
---

Seit ein paar Wochen erscheint beim Start meiner Yosemite-Installation diese wirklich nervige Meldung.

> To view this web content, you need to install the Java Runtime Environment.

Folge ich den Anweisungen des Pop-ups, lande ich meist auf der Java-Seite.

![To view this web content, you need to install the Java Runtime Environment.](/assets/img/blog/2015/01/To_view_this_web_content_popup.png)Da ich regelmäßig entwickle, ist die neueste Java-Version (derzeit sollte das 8u25 sein) bereits installiert. Hier gibt es also nichts zu tun.

Falls ihr daran gedacht habt, Apples Java-Version für den Mac zu installieren: Das ist meiner bescheidenen Meinung nach nicht der richtige Weg. Damit kuriert man vielleicht die Symptome, behebt aber nicht die eigentliche Ursache.

Um die Meldung loszuwerden, muss man die Ursache finden. In meinem Fall war es der Versuch, vor einigen Wochen Facebooks Videochat auszuprobieren. Das war die einzige Installation, die infrage kam, seit ich diese Meldung bekomme. Obwohl ich das Add-on in Firefox deaktiviert hatte, erschien sie beim Start weiterhin.

Um die Meldung endgültig loszuwerden, geht direkt ins Terminal und gebt Folgendes ein:

``` text
launchctl list
```

Wer sich fragt, was launchctl macht: In der [Manpage](https://developer.apple.com/library/mac/documentation/Darwin/Reference/ManPages/man1/launchctl.1.html) steht

> `launchctl interfaces with launchd to load, unload daemons/agents and generally control launchd. launchctl supports taking subcommands on the command line, interactively or even redirected from standard input. These commands can be stored in $HOME/.launchd.conf or /etc/launchd.conf to be read at the time`` `launchd starts.

Jedenfalls solltet ihr nun eine Liste aller in [launchd](http://en.wikipedia.org/wiki/Launchd) geladenen Jobs bekommen. Schaut nach, ob ihr *com.facebook.videochat.{username}.updater in dieser Liste* findet. Was das ist? Eine Art [Facebook-sammelt-deine-Daten-Ding](http://hunterford.me/facebook-peeping-your-system/). Ehrlich gesagt will ich gar nicht viel mehr darüber wissen, ich will es nur loswerden.

*![com.facebook.videochat updater](/assets/img/blog/2015/01/facebook_videochat_updater.png)*

Schaut nach mit

``` text
ls ~/Library/LaunchAgents/ | grep facebook
```

Ihr solltet etwas wie *com.facebook.videochat.{username}.plist* erhalten.<br /> Führt nun

``` text
launchctl unload ~/Library/LaunchAgents/com.facebook.videochat.{username}.plist
```

und danach

``` text
launchctl remove ~/Library/LaunchAgents/com.facebook.videochat.{username}.plist
```

aus. Alternativ könnt ihr auch den folgenden Befehl verwenden:

``` text
launchctl remove com.facebook.videochat.{username}.updater
```

Jetzt könnt ihr die Property-List-Datei löschen:

``` text
rm ~/Library/LaunchAgents/com.facebook.videochat.{username}.plist
```

Sucht nun nach der Anwendung FacebookUpdate mit

ls ~/Library/Internet\\ Plug-Ins/ \| grep Facebook

Wieder solltet ihr etwas wie *FacebookVideoCalling.bundle* finden. Schickt es nach /dev/null mit

``` text
rm ~/Library/Internet\ Plug-Ins/FacebookVideoCalling.bundle
```

Nun gibt es noch etwas loszuwerden:

``` text
rm -R ~/Library/Application\ Support/Facebook/
```

Et voilà, fertig. Die Ursache der Meldung sollte nun verschwunden sein.

Um auch die JAR-Datei selbst loszuwerden, sucht mit Spotlight nach ***FacebookVideoCalling***. Ihr solltet etwas wie ***FacebookVideoCalling**\_v1.6.jar* finden. Löscht es dann im Finder.

![Finding FacebookVideoCalling_v1.6.jar ](/assets/img/blog/2015/01/facebookvideocalling_jar.png)Das ist übrigens das Einzige, was Facebook zur Deinstallation des Videochats vorschlägt. Sie infizieren einen also nicht nur mit dem oben genannten Updater, sie liefern auch keine brauchbaren Informationen, wie man das Zeug wieder deinstalliert.

Dass Facebooks Add-on diesen fiesen Updater installiert hat, ist ziemlich ärgerlich. Für ein Firefox-Add-on einen Job in launchd anzulegen, ist recht fragwürdig. Noch ärgerlicher ist, dass mir das durchgerutscht ist.
