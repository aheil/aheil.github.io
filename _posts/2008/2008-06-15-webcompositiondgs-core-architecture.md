---
title: "Die Kernarchitektur von WebComposition/DGS"
date: 2008-06-15 16:40:37
tags: ["webcomposition", "software architecture", "web engineering"]
description: "Ok, wie würdet ihr die Kernarchitektur eures aktuellen Projekts beschreiben? Inspiriert von Ralfs Idee habe ich gründlich über die Architektur von WebComposition/DGS nachgedacht. …"
---

Ok, wie würdet ihr die Kernarchitektur eures aktuellen Projekts beschreiben? Inspiriert von Ralfs [Idee](http://geekswithblogs.net/theArchitectsNapkin/archive/2008/06/11/how-to-fill-an-empty-napkin.aspx) habe ich gründlich über die Architektur von WebComposition/DGS nachgedacht. Was sind ihre Kernkonzepte und Leitideen? Wenn alles auf eine Serviette passen muss, muss man sich beim Zeichnen der Komponenten wirklich beschränken. Das interaktive [NapkinNotebook](http://www.napkinnotebook.com/) kam da sehr gelegen. Schauen wir uns den ersten Versuch der Architekturskizze an.

![WebComposition/DGS Core Architecture](/assets/img/blog/2008/06/image_4.webp)

Welche Kernkomponenten finden wir in WebComposition/DGS? Nun, da ist der Data Grid Service (DGS) als zentrale Einheit. Was noch? Eine Speicherlösung für Daten und eine weitere für Metadaten. Ok, hier müssen wir zum ersten Mal nachdenken. Gleich zwei? Auf jeden Fall. Metadaten können ganz anders gespeichert sein als die Daten selbst. Glaubt ihr nicht? Denkt an digitale Fotos und die Metadaten aus den EXIF-Daten der Bilder. Die EXIF-Daten werden als RDF in einem Triple Store gespeichert, die Bilder im Dateisystem. Folglich brauchen wir zwei Speicherlösungen.

OK, nächste Komponente im Diagramm: die Benutzer. Interagieren sie direkt mit dem DGS? Nein, normalerweise nutzen sie eine webbasierte Anwendung. Der Benutzer könnte auch eine andere Anwendung oder ein Service sein, aber diese Information gehört nicht in die Skizze. Wichtig ist: Die Interaktion läuft in der Regel über eine andere Komponente, normalerweise eine webbasierte Anwendung.<br /> Nach etwas [Feedback von Ralf](http://geekswithblogs.net/theArchitectsNapkin/archive/2008/06/14/napkins-a-tool-for-the-trade.aspx) habe ich meine Skizze um eine weitere Softwarezelle für die Webanwendung ergänzt. Ergibt viel mehr Sinn, was meint ihr?
