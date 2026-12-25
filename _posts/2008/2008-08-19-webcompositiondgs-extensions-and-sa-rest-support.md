---
title: "WebComposition/DGS-Erweiterungen und SA-REST-Unterstützung"
date: 2008-08-19 19:51:05
tags: ["webcomposition", "semantic web", "web engineering"]
description: "Die letzten Abende habe ich damit verbracht, ein Erweiterungskonzept für den WebComposition/DGS-Ansatz zu schreiben. Ursprünglich suchte ich nach einer semantischen Beschreibung …"
---

Die letzten Abende habe ich damit verbracht, ein Erweiterungskonzept für den WebComposition/DGS-Ansatz zu schreiben. Ursprünglich suchte ich nach einer semantischen Beschreibung für die RESTful-Schnittstelle des DGS. Es gibt viele Ansätze und viel Forschung dazu, WSDL-Schnittstellen um Semantik zu erweitern. OWL-S und WSMO dürften die wichtigsten Beispiele auf diesem Gebiet sein. Bei REST-basierten Ansätzen scheint es allerdings etwas kniffliger zu sein. Für den DGS habe ich beschlossen, den SA-REST-Ansatz des Kno.e.sis Services Science Lab der Wright State University in Ohio auszuprobieren.

``` text
<rdf:Description rdf:about="http://localhost/datagridservice/DataGridService">
    <SAREST:input rdf:resource="http://lsdis.cs.uga.edu/ont.owl#Location_Query" />
    <SAREST:output rdf:resource="http://lsdis.cs.uga.edu/ont.owl#Location" />
    <SAREST:action>HTTP GET</SAREST:action>
    <SAREST:lifting rdf:resource="http://www.restful.ws/lifting.xsl" />
    <SAREST:lowering rdf:resource="http://www.restful.ws/lowering.xsl" />
    <SAREST:operation rdf:resource="http://lsdis.cs.uga.edu/ont.owl#Location_Search" />
</rdf:Description>
```

Allerdings wollte ich das nicht als interne Komponente des DGS umsetzen, da es ein Forschungsprojekt ist und es bisher weder eine Empfehlung noch einen Standard gibt. So kam ich auf das Erweiterungskonzept des DGS, mit dem sich neben den Kernkomponenten dynamisch zusätzliche Erweiterungen laden lassen.

Die Schnittstelle *IExtension* bietet Hotspots, an denen eigener Code direkt vor und nach einem der CRUD-Events (Create, Read, Update, Delete) ausgeführt werden kann.

``` text
namespace WebComposition.Dgs.Extension
{
    public interface IExtension
    {
        bool CreateStartUp(ref ExecutionContext context);
        bool CreateTearDown(ref ExecutionContext context);
        bool ReadStartUp(ref ExecutionContext context);
        //...
    }
 }
```

Der *ExecutionContext* enthält die Request-URI, den zugehörigen Data Adapter und (falls bereits vorhanden) den aktuellen Inhalt, der mit der Response zurückgegeben werden soll.

Die Erweiterung kann den zurückzugebenden Inhalt ändern oder erzeugen. In diesem Fall muss der Rückgabewert auf *false* gesetzt werden. An diesem Dirty Flag erkennt der DGS, dass die Erweiterung einen neuen Inhalt bereitgestellt hat. Alle weiteren internen Funktionen des DGS werden dann übersprungen und der neue Inhalt der Erweiterung wird zurückgegeben.

Um den WebComposition/DGS-Ansatz so flexibel wie möglich zu halten, lassen sich Erweiterungen zur Laufzeit bereitstellen. Der DGS wird über die Datei *web.config* angewiesen, eine Erweiterung zu verwenden.

``` text
<webComposition>
    <dataGridService>
    <extensions>
        <extension type="WebComposition.Dgs.Extensions.SaRest.SaRestHandler,
                   WebComposition.Dgs.Extensions.SaRest,
                   Version=1.0.0.0,
                   Culture=neutral,
                   PublicKeyToken=null" />
      </extensions>
      ...
    </dataGridService>
</webComposition>
```

Auf Basis dieses Mechanismus habe ich meine allererste Erweiterung geschrieben, die SA-REST unterstützt. Schaut man sich SA-REST genauer an, erkennt man vielleicht einen Nachteil des Ansatzes (der direkt mit den REST-Prinzipien zusammenhängt). Bei der Verwendung von RDFa oder einem anderen Microformat in HTML/XHTML ist die Beschreibung des Services eher statisch. Der DGS bietet dagegen eine hochflexible Lösung. Hier zeigt sich die volle Stärke des DGS. Analysiert man die SA-REST-Annotation, stellt man fest, dass es sich um RDF-Tripel handelt, also um Metadaten. Und diese Metadaten lassen sich natürlich im DGS speichern.

Hinzufügen kann man diese Metadaten, indem man ein Update auf der Meta-URI des Services ausführt. In meinem Fall ist das http://localhost/datagridservice/DataGridService/meta. Unten verwenden wir RDF, das auf dem ursprünglichen SA-REST-Beispiel basiert.

Die SA-REST-Erweiterung erweitert nun den URI-Bereich des DGS, was wirklich ein sehr cooles Feature ist. Einmal bereitgestellt, wird der Bereich /meta um /meta/sarest ergänzt. Sendet man nun einen GET-Request an http://localhost/datagridservice/DataGridService/meta/sarest, liefert die Erweiterung die entsprechenden SA-REST-Metadaten zurück, die wir oben verwendet haben.

Zur Abrundung habe ich außerdem einige XSL-Transformationen geschrieben, die XHTML zur Verwendung in beliebigen Webseiten erzeugen. Die mit dem Inhalt gemischte SA-REST-Annotation, wieder auf Basis des ursprünglichen SA-REST-Beispiels, sähe wie unten aus. Denkt daran, dass dieses XHTML-Fragment vom DGS selbst dynamisch über eine Transformation erzeugt wurde.

``` text
<p about="http://localhost/datagridservice/DataGridService" xmlns="http://www.w3.org/1999/xhtml" xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:sarest="http://lsdis.cs.uga.edu/SAREST#">
    The logical input of this service is an
    <span property="sarest:input">http://lsdis.cs.uga.edu/ont.owl#Location_Query</span>
    object. The logical output of this service is a list of
    <span property="sarest:output">http://lsdis.cs.uga.edu/ont.owl#Location</span>
    objects. This service should be invoked using an
    <span property="sarest:action">HTTP GET</span>
    request.
    <meta property="sarest:lifting" content="http://www.restful.ws/lifting.xsl" />
    <meta property="sarest:lowering" content="http://www.restful.ws/lowering.xsl" />
    <meta property="sarest:operation" content="http://lsdis.cs.uga.edu/ont.owl#Location_Search" />
</p>
```

Mit dem Erweiterungskonzept lassen sich neue eigene Komponenten hinzufügen und der DGS noch stärker anpassen, während die SA-REST-Erweiterung eine erste Möglichkeit bietet, die RESTful-Schnittstelle des DGS semantisch zu beschreiben.

Demnächst mache ich einen zweiten Proof of Concept mit einem anderen Ansatz zur Beschreibung von RESTful Services, um die Flexibilität des Erweiterungskonzepts zu zeigen.
