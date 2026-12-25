---
title: "RSS für CRUD-Events"
date: 2008-05-15 19:34:17
tags: ["webcomposition", "semantic web", "web", "web engineering"]
description: "Mit dem letzten Update von WebComposition/DGS bieten wir jetzt RSS-Feeds für CRUD-Events an. Dazu wird die Meta-URI /meta um die zusätzlichen Pfadsegmente /meta/crud, /meta/crud …"
---

Mit dem letzten Update von WebComposition/DGS bieten wir jetzt RSS-Feeds für CRUD-Events an. Dazu wird die Meta-URI /meta um die zusätzlichen Pfadsegmente /meta/crud, /meta/crud und /meta/crud/rss erweitert. Die Meta-URI /meta/crud kann zu /meta/crud/create, /meta/crud/read, /meta/crud/update und /meta/crud/delete erweitert werden. Jede URI verweist auf eine bestimmte Menge von Events. Die Event-URIs in der Form http://www.example.org/meta/crud/abab1c07-9262-4e6a-9f52-3dc497ef92f1 verweisen direkt auf das RDF des jeweiligen Events.

![CRUD Event RSS Feed](/assets/img/blog/2008/05/image_8.png)

Folgt man dieser HTTP-URI, gelangt man direkt zur Beschreibung der Events, wie unten zu sehen. So bleiben wir unserem sorgfältig gewählten URI-Konzept im WebComposition/DGS-Ansatz treu.

``` text
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:meta="http://www.webcomposition.net/2008/02/dgs/meta/"
         xmlns:ns="http://purl.org/dc/elements/1.1/"
         xmlns:crud="http://www.webcomposition.net/2008/02/dgs/crud#">
    <rdf:Description rdf:about="http://www.foo.bar/DataGridService">
        <meta:event>
            <rdf:Description rdf:about="http://www.foo.bar/DataGridService/meta/crud/abab1c07-9262-4e6a-9f52-3dc497ef92f1">
                <ns:date>2008-05-15T19:20:13.7+02:00</ns:date>
                <ns:creator />
                <crud:read rdf:resource="http://www.foo.bar/DataGridService/foobar" />
            </rdf:Description>
        </meta:event>
    </rdf:Description>
</rdf:RDF>
```

Anschaulicher dargestellt sieht das Event etwa so aus wie unten. Folgt man den RDF-Daten, gelangt man zu der Ressource, die von dem Event betroffen war.

![CRUD Events](/assets/img/blog/2008/05/image_6.png)

``` text
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
xmlns:meta="http://www.webcomposition.net/2008/02/dgs/meta/"
xmlns:ns="http://purl.org/dc/elements/1.1/"
xmlns:crud="http://www.webcomposition.net/2008/02/dgs/crud#">
<rdf:Description rdf:about="http://www.foo.bar/DataGridService">
<meta:event>
<rdf:Description rdf:about="http://www.foo.bar/DataGridService/meta/crud/abab1c07-9262-4e6a-9f52-3dc497ef92f1">
<ns:date>2008-05-15T19:20:13.7+02:00</ns:date>
<ns:creator />
<crud:read rdf:resource="http://www.foo.bar/DataGridService/foobar" />
</rdf:Description>
</meta:event>
</rdf:Description>
</rdf:RDF>
```
