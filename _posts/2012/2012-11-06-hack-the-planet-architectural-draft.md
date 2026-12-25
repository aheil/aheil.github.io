---
title: "Architekturentwurf für Hack-The-Planet"
date: 2012-11-06 16:52:37
tags: ["hack-the-planet", "software architecture"]
description: "Nach einer ganzen Reihe von Prototypen habe ich nun endlich einen einfachen Architekturentwurf für die Software der ersten Version meines Hausautomationsprojekts. Da es sich um …"
---

Nach einer ganzen Reihe von Prototypen habe ich nun endlich einen einfachen Architekturentwurf für die Software der ersten Version meines Hausautomationsprojekts.

Da es sich um eine Sicht aus 10.000 Fuß Höhe handelt, kümmere ich mich im Moment nicht um die technischen Details. Ich denke an zwei Hauptkomponenten, **TheWeb und TheHub**.

![Architectural Draft](/assets/img/blog/2012/11/theweb1.jpg)

*TheHub* wäre die Anwendung, die ständig Daten von beliebig vielen lokalen Sensoren sammelt und verschiedene Aktoren steuert. Gleichzeitig würde sie Daten an *TheWeb* senden, um sie der Außenwelt zugänglich zu machen. Ich habe über Vor- und Nachteile eines Push-, eines Pull- oder sogar eines [Pub/Sub-Mechanismus](/blog/a-monologue-on-pubsub) nachgedacht. Fürs Erste ist ein Push der Daten viel einfacher. Und da das nicht meine Hauptschnittstelle für die Interaktion mit der Umgebung wird, müssen die Daten nicht sekundengenau aktuell sein.

Die zweite Komponente, *TheWeb*, wird ein Web Service im REST-Architekturstil, an den ich die Daten von *TheHub* sende und der sie der eigentlichen Webanwendung bereitstellt. Außerdem wird der Service mit verschiedenen externen Diensten da draußen kommunizieren.

Kürzlich wurde ich gefragt, welche Notation ich für meine Skizzen verwende: Sie heißt **WebComposition Architecture Model oder einfach WAM.** Es ist eine recht einfache Notation, um Architekturentwürfe und Abhängigkeiten in verteilten und föderierten Systemen einschließlich der Organisationsgrenzen zu skizzieren. Es gibt eine Reihe von Veröffentlichungen, die die Konzepte hinter WAM vorstellen (auch mein Buch beschäftigt sich ausführlich mit WAM):

- [](http://subs.emis.de/LNI/Proceedings/Proceedings70/GI-Proceedings.70-9.pdf)[A Modeling Approach to Federated Identity and Access Management](http://vsr.informatik.tu-chemnitz.de/publications/2005/12/pdf/)
- [Modeling Federations of Web Applications with WAM](http://vsr.informatik.tu-chemnitz.de/publications/2005/09/pdf/)
- [Capturing the Essentials of Federated Systems](http://vsr.informatik.tu-chemnitz.de/publications/2006/12/pdf)
- [Capturing the Essentials of Federated Systems (Poster)](http://www2006.org/files/1150880652/20060516-PUB-WAMXML@WWW-Poster.pdf)
- [FDX - Federating Devices and Web Applications](http://vsr.informatik.tu-chemnitz.de/publications/2006/08/pdf)
- [Modeling and Managing Federated Web-based Systems](http://vsr.informatik.tu-chemnitz.de/publications/2007/05/pdf)
- [Enabling Architecture Changes in Distributed Web-Applications](http://vsr.informatik.tu-chemnitz.de/publications/2007/06/pdf)
- [Modeling Resources in a Service-oriented World](/assets/files/blog/2012/07/2008-09-15-PUB-ModelingResourcesInAServiceOrientedWorld.pdf)

Kurz gesagt soll es eine sehr einfach zu zeichnende Sprache sein, um Architekturentscheidungen zu vermitteln. Aber das ist vielleicht etwas für einen anderen Beitrag.

Mit diesem Grundentwurf kann ich bald den ersten Code schreiben.
