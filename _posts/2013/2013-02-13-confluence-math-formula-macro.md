---
title: "Math-Formula-Makro für Confluence"
date: 2013-02-13 19:36:04
tags: ["how-to", "tools", "troubleshooting"]
description: "Da wir bei unserer aktuellen Entwicklung viel mit Mathematik zu tun haben und Confluence von Atlassian als Dokumentationssystem verwenden, suchten wir nach einem eleganten Weg …"
---

Da wir bei unserer aktuellen Entwicklung viel mit Mathematik zu tun haben und [Confluence von Atlassian](http://www.atlassian.com/software/confluence/overview/team-collaboration-software) als Dokumentationssystem verwenden, suchten wir nach einem eleganten Weg, unsere Mathematik besser zu dokumentieren als mit E=mc^2.

Wir fanden das [Math-Formula-Makro](https://confluence.atlassian.com/display/DISC/Math+formula#Mathformula-Installation), das ursprünglich für Confluence 3.5 geschrieben und damit getestet wurde und sich mit der von uns genutzten neuesten Version nicht gut verträgt.

Nach den Installationsschritten war er da, der Hinweis auf die Inkompatibilität:

> "There are user macros without any metadata configured in their template. They have been highlighted below. For these macros to be available for use in content they require parameter information. See the [Guide to User Macro Templates](http://docs.atlassian.com/confluence/docs-43/Guide+to+User+Macro+Templates)."

Sucht die hervorgehobenen Makros und klickt auf *Edit*.

![Installed User Macros](/assets/img/blog/2013/02/macro.png)

Fügt im Feld Template Folgendes als allererste Zeile ein:

``` text
## @param size:title=Font Size|type=int|default=150|desc=Font size for formulas in percentage
```

Innerhalb des Templates wird die Schriftgröße als *\$paramsize* angesprochen, in der Beschreibung der Metadaten gibt man den Parameter aber einfach als size an.

Nach diesen Änderungen könnt ihr mit dem Makro eure Formeln erstellen...

![Math Formular Macro](/assets/img/blog/2013/02/macro3.png)
