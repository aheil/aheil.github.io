---
title: "WebComposition/DGS-Update"
date: 2008-05-02 15:14:41
tags: ["webcomposition", "web engineering"]
description: "Nach einigen Diskussionen über die Konfiguration von WebComposition/DGS in dieser Woche haben wir die Schemavalidierung über die Web.config geändert. Der Validierungsbereich ist …"
---

Nach einigen Diskussionen über die Konfiguration von [WebComposition/DGS](http://www.webcomposition.net/dgs) in dieser Woche haben wir die Schemavalidierung über die Web.config geändert. Der Validierungsbereich ist nicht mehr direkt an Data Adapter gebunden. Stattdessen haben wir eine Standardvalidierung eingeführt, die in der Web.config definiert wird, etwa so:

``` text
 <webComposition> <dataGridService> <defaultValidationscope="None"/> ...
```

Gültige Werte sind 'None', 'List' und 'Element'. Dieser Bereich ist der Standard für die Schemavalidierung, wenn ein Information Store angelegt und Daten hinzugefügt werden. Bei 'None' findet keine Validierung statt. Bei 'Element' wird das hinzugefügte XML gegen das Schema validiert, bevor das Element in den Information Store aufgenommen wird (A-priori-Validierung), während bei 'List' die Daten nach dem Hinzufügen gegen das Schema validiert werden (A-posteriori-Validierung).

Die Einstellungen lassen sich leicht mit RDF-Metadaten überschreiben, z. B. mit dem N3-Filter für einen Information Store http://www.foo.bar/myStore:

``` text
<http://www.foo.bar/myStore>
http://www.webcomposition.net/2008/02/dgs/meta/validation
"Element".
```

So kann der Standardwert jederzeit an die Bedürfnisse eines einzelnen Information Stores angepasst werden.
