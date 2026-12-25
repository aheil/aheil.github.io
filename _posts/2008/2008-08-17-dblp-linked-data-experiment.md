---
title: "DBLP-Linked-Data-Experiment"
date: 2008-08-17 08:10:10
tags: ["semantic web", "web engineering"]
description: "Heute habe ich mir ein paar Minuten für ein Experiment mit Linked Data genommen. Der D2R-Server am L3S der Universität Hannover veröffentlicht wöchentlich eine aktualisierte …"
---

Heute habe ich mir ein paar Minuten für ein Experiment mit [Linked Data](http://www.w3.org/DesignIssues/LinkedData.html) genommen. Der [D2R-Server am L3S der Universität Hannover](http://dblp.l3s.de/d2r/) veröffentlicht wöchentlich eine aktualisierte Version der DBLP-Bibliografie. Die URIs des Hannoveraner Servers lassen sich also verwenden, um RDF-Links auf DBLP-Daten zu setzen.

Für sich allein ist das FOAF-Profil für das maschinenlesbare Web ziemlich bedeutungslos, ähnlich wie HTML-Seiten ohne Links. Interessant wird es erst mit zusätzlichen Links in das übrige maschinenlesbare Web. Es gibt inzwischen eine ganze Menge Ressourcen, aber man muss sie erst einmal finden. Mir wurde dazu eine sehr anschauliche Metapher erzählt: Das heutige Semantic Web ist wie ein Land mit Hunderten oder Tausenden von Bahnhöfen, aber ohne Gleise dazwischen. Solange keine Gleise gebaut werden, bieten die Bahnhöfe keinen Mehrwert. So ähnlich ist es beim Semantic Web. Leider ist das Verknüpfen der Ressourcen immer noch eine sehr manuelle und zeitaufwendige Arbeit, die der Mensch erledigen muss.

Einmal verknüpft, wird es interessant, wenn man diese Informationen mit den passenden Werkzeugen durchstöbert. Die besten (wenn auch experimentellen) Werkzeuge dafür sind die folgenden semantischen Browser:

- [Tabulator Project](http://dig.csail.mit.edu/2005/ajar/release/tabulator/0.8/tab.html)
- [Disco Hyperdata Browser](http://www4.wiwiss.fu-berlin.de/rdf_browser/)
- [OpenLink RDF Browser](http://demo.openlinksw.com/DAV/JS/rdfbrowser/index.html)

Um mich selbst mit der [DBLP-Datenbank-URI](http://dblp.l3s.de/d2r/page/authors/Andreas_Heil) zu verknüpfen, muss ich meinem FOAF-Profil nur ein *owl:sameAs*-Tag hinzufügen. Damit können semantische Browser den Links zur DBLP-Datenbank folgen. Die verschiedenen Arten von Links, die man seinem Profil hinzufügen kann, erklärt ein [Tutorial der FU Berlin](http://www4.wiwiss.fu-berlin.de/bizer/d2r-server/linking/).

Da das Hinzufügen dieser Links noch Handarbeit ist, denke ich jetzt darüber nach, eine kleine Komponente zu bauen, die künftig die Publikationen in meiner FOAF-Datei auf Basis einer XML-Eingabedatei aktualisiert. So könnte ich das Aktualisieren der FOAF-Datei teilweise automatisieren. Einige gute Gründe dafür:

- Reines XML schreibt sich leichter als RDF.
- Ich kann das XML an anderen Stellen wiederverwenden, etwa für die Publikationsliste auf meiner Website
- Die Links zu den passenden DBLP-Einträgen werden automatisch gesucht.

Kommentare sind herzlich willkommen.
