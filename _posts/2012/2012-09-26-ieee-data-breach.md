---
title: "Datenleck beim IEEE"
date: 2012-09-26 07:12:15
tags: ["web", "security", "web engineering"]
description: "Vor ein paar Tagen entdeckte Radu Drăgușin ein Datenleck auf den Servern des IEEE, durch das er rund 100.000 Passwörter im Klartext herunterladen konnte (wahrscheinlich auch …"
---

Vor ein paar Tagen entdeckte [Radu Drăgușin](http://www.dragusin.ro/) ein **Datenleck auf den Servern des IEEE**, durch das er rund **100.000 Passwörter im Klartext** herunterladen konnte (wahrscheinlich auch meines).

Einerseits zeigt das, wie entscheidend es ist, sich um die Sicherheit seines Systems zu kümmern, egal ob man ein kleines Unternehmen oder eine weltweite Organisation wie das IEEE ist. Andererseits zeigt es, dass auch große Organisationen, von denen man es nie gedacht hätte, von solch fatalen Sicherheitslücken betroffen sein können.

Radu entschied sich jedoch, (a) die durch diese Lücke gewonnenen Informationen **nicht öffentlich zu machen** (großes Lob dafür), (b) auf [ieeelog.com](http://ieeelog.com/) verschiedene Statistiken auf Basis der Daten zu veröffentlichen (die tatsächlich interessant sind, ohne Rückschlüsse auf Einzelne zuzulassen) und (c) **das IEEE über das Leck zu informieren** (auch dafür ein Lob). Man kann also sagen, dass er mit den erhaltenen Daten recht verantwortungsvoll umging und zumindest einige Prinzipien des [IEEE Computer Society Code of Ethics](http://www.computer.org/portal/web/certification/resources/code_of_ethics) befolgte.

Ein Ergebnis seiner Analyse ist, dass fast 300 Nutzer das Passwort 123456 verwenden. Das erinnert mich an Mel Brooks' epische Star-Wars-Parodie [Spaceballs](http://www.imdb.com/title/tt0094012/), in der Dark Helmet sagt:

> "So the combination is... one, two, three, four, five? That's the stupidest combination I've ever heard in my life! That's the kind of thing an idiot would have on his luggage!"

Daraufhin ging ich direkt zu meinem IEEE-Konto und änderte das Passwort. Zum Glück war es eines, das ich auf keiner anderen Seite außer beim IEEE verwendet habe. Wenn ihr also ein IEEE-Konto habt, solltet ihr wohl direkt hingehen und eures ebenfalls ändern, falls noch nicht geschehen.

![Most used IEEE passwords](/assets/img/blog/2012/09/ieee.png)

Und Radu, falls du diesen Beitrag jemals liest: Schau bitte bei Gelegenheit in die Logdateien und lass mich wissen, ob der Benutzer *aheil* dort ebenfalls auftaucht.
