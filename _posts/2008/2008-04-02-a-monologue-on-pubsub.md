---
title: "Ein Monolog über Pub/Sub"
date: 2008-04-02 14:18:37
tags: ["research", "software architecture", "software engineering"]
description: "Für unseren aktuellen webbasierten Forschungsprototyp werde ich einen Publish/Subscribe-Mechanismus implementieren. Daher interessiert mich, was sich andere bereits zu diesem …"
---

Für unseren aktuellen webbasierten Forschungsprototyp werde ich einen Publish/Subscribe-Mechanismus implementieren. Daher interessiert mich, was sich andere bereits zu diesem Pattern überlegt haben. Sucht man nach dem Pub/Sub-Paradigma, liefert Google an erster Stelle den entsprechenden [Wikipedia-Artikel](http://en.wikipedia.org/wiki/Publish/subscribe). Beim Überfliegen des Artikels finden sich einige Ansatzpunkte, die man sich merken sollte:

- Pub/Sub ist mit dem *Message-Queue-Paradigma* verwandt
- Subscriber erhalten typischerweise nur eine Teilmenge aller veröffentlichten Nachrichten; die Auswahl der zu empfangenden Nachrichten nennt man *Filterung*
- In *topic-basierten* Systemen werden Nachrichten an *Topics* oder *benannte logische Kanäle* veröffentlicht
- In *inhaltsbasierten* Systemen müssen Attribute oder der Inhalt der Nachrichten den vom Subscriber definierten Bedingungen entsprechen
- In *hybriden Systemen* senden Publisher Nachrichten an Topics; Subscriber erhalten nur inhaltsbasierte Subscriptions zu einem bestimmten Topic
- *Broker* können verwendet werden, um Subscriptions zu verwalten, Nachrichten zu speichern und weiterzuleiten und die Filterung zu übernehmen
- Zum ersten Mal beschrieben wurde ein Pub/Sub-Mechanismus in [Exploiting Virtual Synchrony in Distributed Systems](http://portal.acm.org/citation.cfm?id=41457.37515&coll=Portal&dl=ACM&CFID=22286333&CFTOKEN=74491855) [\[pdf\]](http://portal.acm.org/ft_gateway.cfm?id=37515&type=pdf&coll=Portal&dl=ACM&CFID=22286333&CFTOKEN=74491855) von K. Birman und T. Joseph.
- Publisher und Subscriber kennen die Systemtopologie nicht; Publisher wissen nichts von der Existenz irgendwelcher Subscriber; dadurch lässt sich ein *lose gekoppeltes* System schaffen
- Die *Skalierbarkeit* von Pub/Sub unter hoher Last in großen Installationen ist derzeit noch eine Forschungsfrage

Auf der Suche nach weiteren Informationen im Web stieß ich auf das [Publish/Subscribe-Integrationspattern](http://msdn2.microsoft.com/en-us/library/ms978603.aspx) von Microsofts patterns & practices. Die Problemstellung klingt sinnvoll:

- Wie kann eine Anwendung in einer Integrationsarchitektur Nachrichten nur an die Anwendungen senden, die an diesen Nachrichten interessiert sind, ohne die Identität der Empfänger zu kennen?

In der Beschreibung des Kontexts werden die folgenden Kommunikationsinfrastrukturen genannt:

- *Bus*
- *Broker*
- *Point-to-Point*

Im Gegensatz zum Wikipedia-Artikel lernen wir hier drei verschiedene Arten von Mechanismen kennen:

- *List-based Publish/Subscribe*
- *Broadcast-based Publish/Subscribe*
- *Content-based Publish/Subscribe*

Bei genauerem Hinsehen verwaltet der Mechanismus *List-based Publish/Subscribe* eine Liste von Subscribern, ähnlich wie das Observer-Pattern. Mit den Operationen *Attach()* und *Detach()* lässt sich die Liste der Subscriber ändern, während *Notify()* Aktualisierungen an die Subscriber sendet. Das scheint gut geeignet zu sein, wenn man einen Publisher und viele Subscriber hat, aber weniger, wenn Subscriber viele Subjects beobachten. Die Kernfunktionalität von List-based Publish/Subscribe lässt sich also so zusammenfassen:

- Der Publisher führt eine Liste aller Subscriber
- Der Publisher benachrichtigt jeden einzeln

Versteht man Subscription-Listen als benannte Kanäle, stellt *List-based Publish/Subscribe* einen *topic-basierten Subscription-Mechanismus* dar.

Der Mechanismus *Broadcast-based Publish/Subscribe* kippt Nachrichten einfach in das lokale Netzwerk. Jeder Subscriber ist selbst dafür verantwortlich, zuzuhören und *die Betreffzeile* der Nachricht *zu prüfen*. Passt die Betreffzeile, verarbeitet der Subscriber die Nachricht. Dieser Ansatz scheint ein Optimum bei der Entkopplung des Systems zu sein. Eindeutig handelt es sich dabei um eine Art *topic-basiertes System*. Muss der Publisher die Subscriber eines bestimmten Topics kennen, kann man einen *hybriden* Ansatz wählen, bei dem ein zusätzlicher Prozess Informationen über interessierte Subscriber abfragt. Dafür muss allerdings jeder Subscriber auf die Anfrage antworten. Eine weitere im Artikel genannte Bezeichnung ist *publish/subscribe channel with reactive filtering*, da jeder Subscriber die Nachrichten selbst filtern muss.

Anders als im Wikipedia-Artikel unterscheidet der Autor hier zwischen *topic-basierten* und *inhaltsbasierten* Mechanismen. In diesem Zusammenhang gelten sowohl List-based Publish/Subscribe als auch Broadcast-based Publish/Subscribe als *topic-basierte* Mechanismen.

Während Topics als vordefinierte Menge von Subjects gelten, kann jede Nachricht in einem inhaltsbasierten System als einzelner dynamischer logischer Kanal verstanden werden. Diese Idee wurde in [The Evolution of Publish/Subscribe Communication Systems](http://www.springerlink.com/content/jj8edj6rn4ym5w1f/?p=8c4f0e28ea4e441cb3f3eaed1f2e6a99π=27) [\[pdf\]](http://www.springerlink.com/content/6mxv8x0h7qddf540/fulltext.pdf) vorgeschlagen. Auf dieses Paper kommen wir später zurück.

Wo man die Pub/Sub-Funktionalität implementiert, hängt von der zugrunde liegenden Kommunikationsstruktur ab:

- Bus: Den Subscription-Mechanismus in der Bus-Schnittstelle implementieren
- Broker: Den Mechanismus über Subscription-Listen beim Broker implementieren
- Point-to-Point: Den Mechanismus über Subscription-Listen im Publisher implementieren

Der Artikel unterscheidet außerdem zwischen *festen* und *dynamischen Subscriptions*. Während Anwendungen feste Subscriptions nicht selbst steuern können, lassen sich dynamische Subscriptions über bestimmte Steuernachrichten ändern.

Einige weitere Schlagworte aus dem Artikel:

- *Initial Subscription*: Wie teilen Subscriber der Kommunikationsinfrastruktur ihre Subscription mit, wenn sie neu hinzukommen?
- *Wildcard Subscription*: Falls unterstützt, können Subscriber mit einer einzigen Subscription mehrere Topics abonnieren
- *Topic Discovery:* Wie können Subscriber verfügbare Topics finden, wenn dynamische Subscriptions unterstützt werden?

Wie man ein [dynamisches listenbasiertes Publish-Subscribe-Pattern](http://msdn2.microsoft.com/en-us/library/ms752254.aspx) implementiert, zeigt die MSDN Library.

Ich fand auch einen [Artikel](http://soa-eda.blogspot.com/2006/11/how-eda-extends-soa-and-why-it-is.html) darüber, wie EDA (*Event-Driven Architecture*) die SOA erweitert, einschließlich einer schönen [Darstellung](http://photos1.blogger.com/blogger/6439/1201/1600/SOA-EDA02.jpg) der Idee hinter EDA. Dort wird EDA eher für einen Publish/Subscribe-Mechanismus vorgeschlagen als für einen Command/Control-Mechanismus, wie ihn SOA bietet. EDA scheint besonders geeignet, wenn man es zu tun hat mit

- *Workflow*-artigen Prozessen und
- Prozessen, die *funktionale Organisationsgrenzen überschreiten.*

Erwähnt wird auch, dass ein *deklaratives Modell* das EDA-Pub/Sub-Pattern gut unterstützen würde.

Außerdem stieß ich auf [diesen Artikel](http://www.enterpriseintegrationpatterns.com/PublishSubscribeChannel.html), der einen kurzen Überblick über das Pattern Publish-Subscribe Channel aus dem Buch Enterprise Integration Patterns von G. Hohpe und B. Woolf gibt. Im Kern sagt er, dass der Kanal eine Kopie der Nachricht an jeden Ausgangskanal liefert, wobei jeder Ausgangskanal nur einen Subscriber hat. Nachdem die Nachricht verarbeitet wurde, wird sie aus dem Kanal entfernt.

Ein Blick in das eingangs erwähnte [Exploiting Virtual Synchrony in Distributed Systems](http://portal.acm.org/citation.cfm?id=41457.37515&coll=Portal&a%3Cbr%20/%3E%3Cbr%20/%3E%3Cbr/%3E%0Amp;dl=ACM&CFID=22286333&CFTOKEN=74491855) gewährt Einblick in verschiedene Probleme verteilter Systeme. Eine interessante Tatsache, die man im Kopf behalten sollte, betrifft Synchronität und Asynchronität. Benötigt der Publisher Antworten, können das bei n Subscribern 0, 1 oder n sein. Erwartet man 0 Antworten, betreibt man eigentlich ein asynchrones System. Für sogenannte Prozessgruppen gibt es eine Schnittstelle, über die man einer Gruppe beitreten oder sie verlassen, aber auch Aktualisierungen über die Gruppenzugehörigkeit erhalten kann. Klingt bekannt? Ich sehe hier das Observer-Pattern. Im beschriebenen News-Dienst erkennt man bereits die gemeinsamen Konzepte von oben: "*Each subscriber receives a copy of any message having a 'subject' for which it has enrolled on the order they were posted.*". Die Beschreibung ist insgesamt recht abstrakt, gibt aber einen interessanten Einblick in die Entwicklung des Mechanismus.

Danach landete ich direkt bei [The Evolution of Publish/Subscribe Communication Systems](http://www.springerlink.com/content/jj8edj6rn4ym5w1f/?p=8c4f0e28ea4e441cb3f3eaed1f2e6a99π=27), einer gut geschriebenen Zusammenfassung des Publish/Subscribe-Paradigmas. Besonders die Entkopplung wird dort gegliedert in

- *Anonymität*: Die Parteien müssen sich nicht kennen,
- *Zeitliche Entkopplung*: Interagierende Parteien müssen nicht gleichzeitig aktiv sein,
- *Entkopplung im Ablauf*: Senden und Empfangen blockieren die Parteien nicht.

Wieder begegnen uns inhaltsbasierte und topic-basierte Mechanismen, was mich an der Klassifikation des Wikipedia-Artikels zweifeln lässt. Zurück zum Paper: Die Autoren stellen fest, dass sich inhaltsbasierte Pub/Sub-Systeme nicht stützen können auf

- Zentralisierte Architekturen, basierend auf
- Lösungen auf Netzwerkebene.

Ein einzelner Server wird mit einer großen Zahl von Subscribern schlicht nicht fertig, und die begrenzte Anzahl von IP-Multicast-Adressen reicht nicht für die vielen logischen Kanäle. Stattdessen schlagen sie eine Umsetzung *auf Anwendungsebene* vor, mit einer Reihe von *Event-Brokern*, die Informationen *Point-to-Point* austauschen. Für die Interaktion der Broker werden folgende Punkte genannt:

- *Subscription und Informationsrouting*: d. h. eine Zuordnung zwischen Subscriptions und Subscribern herstellen sowie Operationen abgleichen und weiterleiten.

Erwähnenswert ist vielleicht, dass sich beide Paper mit Kommunikationssystemen eher auf der Ebene von Netzwerk- und Overlay-Netzwerk-Infrastrukturen befassen als auf Anwendungsebene. Die Konzepte sind jedoch dieselben.

Baldoni bringt das Konzept von Ad-hoc-*Subscription-Sprachen* ins Spiel, vergleichbar mit SQL für Datenbanken. Das setzt allerdings A-priori-Wissen über die Struktur des Informationsraums voraus. Zumindest klingt die Idee, Subscriptions oder Topics mit einer Abfragesprache auszuwählen, recht reizvoll. Als künftige Forschungsrichtung wird eine mögliche *formale Spezifikation des Subscription-Dienstes* eines Pub/Sub-Systems vorgeschlagen.

- Eine *Notification-Semantik* würde festlegen, *ob*, *wann* und *wie oft* eine Information an einen Subscriber geliefert wird. Das gilt als unverzichtbar, wenn Pub/Sub-Mechanismen in unternehmenskritischen oder verlässlichen Anwendungen eingesetzt werden sollen.
- Eine *Publishing-Semantik* sollte es ermöglichen, die Lebensdauer von Informationen festzulegen. In einem Pub/Sub-basierten System darf der Subscriber keine Elemente aus einer Queue entfernen. Um einen Überlauf zu vermeiden, muss die Information aus der Queue entfernt werden. Das hängt aber eindeutig vom Publisher ab.

Ein weiteres oft zitiertes Paper, das ich mir ansehe, ist [The Many Faces of Publish/Subscribe](http://portal.acm.org/citation.cfm?id=857076.857078&coll=Portal&dl=ACM&CFID=22422977&CFTOKEN=62082263) [\[pdf\]](http://portal.acm.org/ft_gateway.cfm?id=857078&type=pdf&coll=Portal&dl=ACM&CFID=22422977&CFTOKEN=62082263). Ähnlich wie im vorigen Paper werden die drei Entkopplungsdimensionen Zeit, Raum und Synchronisation betrachtet, um die gemeinsamen Konzepte der verschiedenen Pub/Sub-Varianten herauszuarbeiten. Wir lernen, dass individuelle Point-to-Point- und synchrone Kommunikation zu starren und statischen Anwendungen führt. Drei Arten von Pub/Sub-Mechanismen werden eingeführt:

- *Topic-basiert*
- *Inhaltsbasiert*
- *Typbasiert*

Die grundlegenden Begriffe für das Senden und Empfangen von Nachrichten über einen Software-Bus sind hier

- *Event* für die zu liefernde Nachricht und
- *Notification* für den Vorgang der Auslieferung dieses Events.

Das Kernsystem sollte Folgendes bieten:

- Einen *Event-Notification-Service* mit
- *Speicherung und Verwaltung* von Subscriptions und
- *effizienter Auslieferung von Events*.

Die Operationen heißen hier *subscribe()*, *unsubscribe()* und *publish()* und unterscheiden sich kaum von denen, die wir vom Observer-Pattern kennen. Neu ist die Operation *advertise()*, mit der ein Publisher die Art künftiger Events ankündigt. So kann sich der Event-Service auf die erwarteten Event-Ströme einstellen, und Subscriber erfahren, wenn neue Arten von Informationen verfügbar werden. Wir lernen hier auch alternative Kommunikationsparadigmen kennen:

- Beim *Message Passing* geht es nur um das Senden und Empfangen von Nachrichten über Kommunikationskanäle. Für den Sender ist der Vorgang asynchron, während der Empfänger synchron agieren muss. Beide Parteien müssen gleichzeitig aktiv sein und der Sender muss seine Empfänger kennen. Folglich sind die Parteien sowohl räumlich als auch zeitlich gekoppelt.
- *RPC* (erstmals erwähnt in [Implementing Remote Procedure Calls](http://portal.acm.org/citation.cfm?id=773379.806609&coll=Portal&dl=ACM&CFID=61993592&CFTOKEN=61217678) [\[pdf\]](http://portal.acm.org/ft_gateway.cfm?id=806609&type=pdf&coll=Portal&dl=ACM&CFID=61993592&CFTOKEN=61217678) und [A Survey of Remote Procedure Calls](http://portal.acm.org/citation.cfm?id=382244.382832&coll=Portal&dl=ACM&CFID=61993592&CFTOKEN=61217678) [\[pdf\]](http://portal.acm.org/ft_gateway.cfm?id=382832&type=pdf&coll=Portal&dl=ACM&CFID=61993592&CFTOKEN=61217678)) lässt entfernte Interaktionen genauso aussehen wie lokale. Hier haben wir eine starke räumliche und zeitliche Kopplung, da das aufrufende Objekt eine Referenz auf das aufgerufene hält. Ein Versuch, die Synchronität zu beseitigen, waren z. B. die One-Way-Modifier in CORBA. In diesem Zusammenhang erwähnen die Autoren den Ausdruck *Fire-and-forget*.
- *Notifications* entkoppeln die Synchronisation durch zwei unabhängige Aufrufe. Der erste (vom Client an den Server) übergibt eine Callback-Referenz, über die der Server den Client über Änderungen benachrichtigt. Das wird als eingeschränkte Version des Pub/Sub-Mechanismus bezeichnet und hängt direkt mit dem Observer-Pattern zusammen, das wir bereits kennen.
- *Shared Spaces* werde ich definitiv nicht verwenden, die Zusammenfassung ist aber interessant zu lesen. Die gesamte Kommunikation läuft über *Tuple Spaces* (z. B. aus Linda bekannt) mit den drei Operationen *in()*, *out()* und *read().* Dieser Ansatz ist zeitlich und räumlich entkoppelt, bleibt aber synchronisiert und damit nur begrenzt skalierbar.
- *Message Queuing* nutzt häufig einen Pub/Sub-Mechanismus. Anders als Tuple Spaces bieten Message Queues gewisse Garantien zu Transaktionen, Timing und Reihenfolge. Anders als beim bisher beschriebenen Pub/Sub-Mechanismus holt der Consumer die Nachrichten nebenläufig ab.

Zu den drei Pub/Sub-Formen<br /> finden wir einige genauere Informationen:

- *Topic-basiertes* Pub/Sub beruht auf *Topics* oder *Subjects* und erweitert damit den Begriff des Kanals. Subscriber können Topics abonnieren, die über *Schlüsselwörter* identifiziert werden und mit den Konzepten *Gruppe* und *Gruppenkommunikation* verwandt sind. Denkt nun an das oben besprochene Paper: Das in [Exploiting Virtual Synchrony in Distributed Systems](http://portal.acm.org/citation.cfm?id=41457.37515&coll=Portal&dl=ACM&CFID=22286333&CFTOKEN=74491855) beschriebene Isis-System wird auch hier als dasjenige genannt, das das Pub/Sub-Konzept erstmals eingeführt hat. Ein schöner Ausdruck aus dem Abschnitt ist das Konzept des *Event Space*. In topic-basierten Systemen kann der Event Space hierarchisch adressiert werden, während Gruppen meist nur eine flache Struktur bieten.
- *Inhaltsbasiertes* Pub/Sub (aka *eigenschaftsbasiert*) führt ein Subscription-Schema ein, das auf dem jeweiligen Event beruht. Eigenschaften von Events, die sich zur Strukturierung eignen, könnten sein: *interne Attribute von Datenstrukturen* oder *mit Events verknüpfte Metadaten.* Auch hier lesen wir wieder von *Subscription-Sprachen*, genauer von Filtern in Form von *Name-Wert-Paaren*, kombiniert mit einfachen Operatoren (=, \<, \>, \<=, \>=), woraus sich sogenannte *Subscription Patterns* ergeben.
- *Typbasiertes* Pub/Sub soll die namensbasierte Klassifikation von Topics durch ein Schema nach dem Typ der Events ersetzen.

Bei genauerer Betrachtung von *Events* lernen wir die Unterteilung in *Messages* (Auslieferung über eine einzige Operation, z. B. notify) und *Invocations* (das Event löst eine bestimmte Operation beim Subscriber aus) kennen. Invocations richten sich zudem an eine bestimmte Art von Objekten und haben eine wohlbekannte Semantik. Unterscheiden kann man auch zwischen One-Way-Aufrufen (COM+ oder CORBA Event Service) und solchen, die einen Rückgabewert verlangen.

Wir sehen dort verschiedene Arten von Architekturen:

- *Zentralisierte Architekturen* speichern und leiten Events über eine zentrale Komponente weiter. Folglich ist diese Komponente ein Single Point of Failure.
- *Verteilte Architekturen* verzichten auf diese zentrale Komponente und eignen sich gut für eine effiziente Auslieferung von Nachrichten.
- Hybride Ansätze bieten einen dezentralen Benachrichtigungs- und Speicherdienst.

Auch die *Verbreitung* von Nachrichten wird besprochen, hängt aber stark von den zugrunde liegenden Konzepten ab. Effizientes Multicast in inhaltsbasierten Pub/Sub-Systemen gilt jedoch weiterhin als Problem.

Einige weitere Punkte betreffen QoS:

- Da der Publisher nicht weiß, wann und ob die gesendeten Nachrichten verarbeitet werden, braucht es einen Mechanismus, der die *Persistenz* der Informationen sicherstellt.
- Weitere QoS-Eigenschaften betreffen *Prioritäten* (nur für Nachrichten relevant, die unterwegs sind) und *Transaktionen*, wenn mehrere Nachrichten zu atomaren Operationen zusammengefasst werden.
- *Zuverlässigkeit* wird schließlich als eine der wichtigsten Eigenschaften verteilter Informationssysteme genannt.

Mit diesen Informationen im Hinterkopf werfe ich nun einen Blick in das Whitepaper [Publish-Subscribe Notification for Web Services](http://www.ibm.com/developerworks/library/specification/ws-pubsub/) [\[pdf\]](http://www.ibm.com/developerworks/library/ws-pubsub/WS-PubSub.pdf) aus der WS-Notification-Familie. Das Dokument behandelt das Notification-Pattern für *benachrichtigungsbasierte* oder *ereignisgesteuerte* Systeme im Kontext von Web Services. Hier sehen wir dasselbe Muster wie zuvor:

- Subscriber registrieren sich dynamisch beim Publisher
- Mehrere Subscriber können sich bei einem Publisher registrieren
- Der verteilende Web Service sendet jedem Subscriber eine eigene Kopie

Die Spezifikation definiert (unter anderem) einige interessante Anforderungen:

- Unterstützung von *Geräten mit beschränkten Ressourcen*
- Unterstützung von *direkter und über Broker vermittelter Benachrichtigung*
- *Transformation und Aggregation von Topics über Broker*
- *Veröffentlichung von Laufzeit-Metadaten* (um verfügbare Elemente zu finden)
- *Föderation von Brokern* ermöglichen

Im Abschnitt zur Terminologie findet sich eine weitere interessante Aussage: "*a Subscription is a WS-Resource*", wobei eine WS-Resource wie folgt definiert ist:

"*A Web service having an association with a stateful resource, where the stateful resource is defined by a resource properties document type and the association is expressed by annotating a WSDL portType with the type definition of the resource properties document*"

Alles klar? Betrachten wir Subscriptions zumindest als Ressourcen. Diese Idee passt gut zu meiner aktuellen Forschung.

Auch hierarchisch strukturierte Topics werden berücksichtigt: *Topic Trees* sind hierarchisch strukturierte Topics, und *Topic Spaces* sind eine Menge von Topic Trees, die (offensichtlich aus administrativen Gründen) im selben Namespace zusammengefasst sind.

Es ist tatsächlich das erste Dokument, das sich mit Sicherheitsaspekten befasst. Es führt die folgenden Klassen von Angriffen auf:

- *Veränderung von Nachrichten*
- *Offenlegung von Nachrichten* aka Vertraulichkeit
- *Schlüsselintegrität*
- *Authentifizierung*
- *Zurechenbarkeit*, d. h. eine Funktion aus Art und Stärke des verwendeten Schlüssels/Algorithmus
- *Verfügbarkeit*, z. B. DoS-Angriffe
- *Replay* von Nachrichten

Zu guter Letzt fand ich auf CodePlex das [Distributed Publish/Subscribe Event](http://www.codeplex.com/pubsub) System: Im [Whitepaper](http://www.codeplex.com/pubsub/Release/ProjectReleases.aspx?ReleaseId=5467) werden die verschiedenen Arten von Pub/Sub charakterisiert durch

- *Kopplung*
- *Über Broker vermittelte Subscriptions*
- *Persistente* vs. *flüchtige Subscriptions*
- *Auslieferung von Events* und
- *Routing*.

Die Web Solutions Platform (WSP) ist als *verteiltes* Pub/Sub-System entworfen und funktioniert sowohl innerhalb eines Rechners als auch zwischen Rechnern. Anwendungen abonnieren hier Event-Typen, es sieht also nach einem eventbasierten Pub/Sub-System aus. Das Dokument beschreibt noch das System selbst genauer, enthält aber keine weiteren Informationen zu Publish/Subscribe-Mechanismen im Allgemeinen.

Das ist eine Menge Stoff, und nun muss ich etwas Zeit investieren, um all diese Informationen für meinen Entwurf zu durchdenken.
