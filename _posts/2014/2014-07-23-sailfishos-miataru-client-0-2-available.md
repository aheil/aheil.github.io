---
title: "Miataru-Client 0.2 für SailfishOS verfügbar"
date: 2014-07-23 23:44:30
tags: ["miataru", "jolla", "sailfishos"]
description: "Heute haben wir Version 0.2 des Miataru-Clients für SailfishOS auf OpenRepos veröffentlicht. Von dort ist sie über die Warehouse-App erhältlich. Zunächst einmal hat sich Cyril …"
---

Heute haben wir Version 0.2 des Miataru-Clients für SailfishOS auf [OpenRepos](https://openrepos.net/content/aheil/miataru) veröffentlicht. Von dort ist sie über die Warehouse-App erhältlich.

Zunächst einmal hat sich Cyril Lintanff viel Mühe gegeben und ein fantastisches Logo für die SailfishOS-App entworfen.

[![Miataru Icon](/assets/img/blog/2014/07/miataru-icon-2.png)](https://openrepos.net/content/aheil/miataru)Wir haben das ursprüngliche Miataru-M aus der [iPhone-App](http://miataru.com/ios/) genommen und an die Richtlinien von SailfishOS angepasst. Schaut man sich das M an, ist es eine Markierung auf einer Karte, wobei das SailfishOS-Logo als Höhenlinienkarte dient. Aller Dank für dieses umwerfende Design gebührt Cyril.

Mit Version 0.2 haben wir das jüngste Startproblem behoben, durch das die App genau ein einziges Mal startete. Außerdem haben wir eine Art Versionierung der Datenbank eingeführt, mit der sich Datenbanken von jeder Version einfach auf jede höhere aktualisieren lassen. Der erste Start dauert vielleicht eine Sekunde länger, dafür sparen wir beim Wechsel zwischen den Seiten der App einige Millisekunden.

![Miataru First Page](/assets/img/blog/2014/07/0.2-1_firstPage.webp)Dank Daniel, der auf dem [Miataru](http://www.miataru.com)-Server ausgiebig live debuggt hat, konnten wir außerdem einige fehlerhafte Requests korrigieren (die auch zu neuen Testfällen für den Miataru-Server führten). Im SailfishOS-Client können wir nun alle Geräte aus der Geräteliste auf der Karte anzeigen. Leider klebt das eigene Gerät noch an den Koordinaten von Karlsruhe, wo die App derzeit entwickelt wird. Ich habe es noch nicht geschafft, vollständig auf die interne Positions-API des Jolla-Telefons zuzugreifen, aber genau daran arbeiten wir als Nächstes.

![Miataru Map on SailfishOS](/assets/img/blog/2014/07/0.2-1_map.webp) Ein eigenes Diskussionsforum oder einen Bugtracker gibt es noch nicht. Am einfachsten schickt ihr Wünsche oder Fragen zur App über die [OpenRepos-Seite der App](https://openrepos.net/content/aheil/miataru). Dort kann man derzeit kommentieren, und die Kommentare werden regelmäßig gelesen.

Bleibt dran für das nächste Update...
