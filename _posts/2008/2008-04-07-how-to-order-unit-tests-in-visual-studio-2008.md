---
title: "Reihenfolge von Unit-Tests in Visual Studio 2008 festlegen"
date: 2008-04-07 13:38:38
tags: [".net", "visual studio"]
description: "Manchmal kann es nötig sein, etwas Ordnung in seine Unit-Tests in Visual Studio zu bringen. Das ist zwar nicht wirklich die Idee von Unit-Tests, aus verschiedenen Gründen kann es …"
---

Manchmal kann es nötig sein, etwas Ordnung in seine Unit-Tests in Visual Studio zu bringen. Das ist zwar nicht wirklich die Idee von Unit-Tests, aus verschiedenen Gründen kann es aber notwendig sein. Bei diesem Problem musste ich die MSDN-Dokumentation eine Weile durchsuchen.

Ich suchte verzweifelt nach einer Syntax wie:

``` text
[TestMethod(Order = 1)]
```

Die einzige Möglichkeit, eine Reihenfolge festzulegen, ist jedoch, zusätzlich zu den Unit-Tests [Ordered Tests](http://msdn2.microsoft.com/en-us/library/ms182629(VS.80).aspx) anzulegen.

Dazu erstellt man zuerst eine Reihe von [Unit-Tests](http://msdn2.microsoft.com/en-us/library/ms182515(VS.80).aspx). In meinem Fall sollten einige Tests nur ausgeführt werden, nachdem andere erfolgreich durchgelaufen sind. Andernfalls könnte das Ergebnis so aussehen:

![Failed Unit Test](/assets/img/blog/2008/04/image.png)

Nun legen wir ein neues Testprojekt namens *Order Test* an:

![Add New Ordered Test](/assets/img/blog/2008/04/image_3.png)

Öffnet man das Projekt, kann man die Reihenfolge der zuvor geschriebenen Unit-Tests festlegen:

![Arrange an Ordered Test](/assets/img/blog/2008/04/image_4.png)

Ausführen lässt sich der Test dann, indem man ihn im Fenster *Test View* auswählt. Die Tests erscheinen dort nur als ein Eintrag in der Liste, aber ihr werdet sehen, dass alle ausgewählten Tests erfolgreich durchlaufen, und zwar in der richtigen Reihenfolge.

![Succesfull Ordered Test](/assets/img/blog/2008/04/image_5.png)
