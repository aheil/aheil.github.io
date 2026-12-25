---
title: "Liste der Erweiterungen in WebComposition/DGS abfragen"
date: 2008-08-20 20:05:31
tags: ["webcomposition", "semantic web", "web engineering"]
description: "Wer nicht sicher ist, ob eine DGS-Instanz eine bestimmte Erweiterung bietet, schaut einfach in die Metadaten des Services, z. B. http://www.restful.ws/datagridservice/meta. Dort …"
---

Wer nicht sicher ist, ob eine DGS-Instanz eine bestimmte [Erweiterung](/blog/webcompositiondgs-extensions-and-sa-rest-support) bietet, schaut einfach in die Metadaten des Services, z. B. http://www.restful.ws/datagridservice/meta. Dort findet ihr alle verfügbaren Erweiterungen mit dem Prädikat http://www.webcomposition.net/2008"02/dgs/meta/extension (wir sagen "has extension"). Im Beispiel unten sehen wir die SA-REST-Erweiterung, die ich [gestern](/blog/webcompositiondgs-extensions-and-sa-rest-support) vorgestellt habe.

``` text
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:ns="http://purl.org/dc/elements/1.1/"
         xmlns:crud="http://www.webcomposition.net/2008/02/dgs/crud#"
         xmlns:meta="http://www.webcomposition.net/2008/02/dgs/meta/"
         xmlns:sarest="http://lsdis.cs.uga.edu/SAREST#">
  <rdf:Description rdf:about="http://www.restful.ws/DataGridService">
    <!-- ... -->
    <meta:extension>WebComposition.Dgs.Extensions.SaRest.SaRestHandler</meta:extension>
    <!-- ... -->
  </rdf:Description>
<rdf:RDF>
```
