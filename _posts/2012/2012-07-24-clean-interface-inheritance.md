---
title: "Saubere Schnittstellenvererbung"
date: 2012-07-24 15:17:10
tags: ["software engineering", ".net", "software architecture"]
description: "Kürzlich hatte ich mit einem Kollegen ein interessantes Gespräch über Schnittstellenvererbung. Anlass war eine Entscheidung, wie grundlegendes Verhalten auf Basis einer Reihe von …"
---

Kürzlich hatte ich mit einem Kollegen ein interessantes Gespräch über Schnittstellenvererbung. Anlass war eine Entscheidung, wie grundlegendes Verhalten auf Basis einer Reihe von Interfaces für mehrere Klassen implementiert werden sollte. Zunächst war mir nicht wohl dabei, ein Interface von einem anderen erben zu lassen. Ich war ziemlich voreingenommen durch das Design der Codebasis, an der ich gerade arbeite.

Allgemein gesagt erbt dort jede Klasse von ihrem ganz eigenen Interface. Zusätzlich spiegelt sich das Vererbungsschema der Klassen in der Vererbung der Interfaces wider, wie das folgende Beispiel zeigt. Warum sollte man sich überhaupt ein solches Design ausdenken?

![Complexe Interface Inheritance](/assets/img/blog/2012/07/interfaces1.png)

Um dieses Design zu verstehen (und es ist immerhin ein Design), braucht man etwas mehr Kontext. In dieser Codebasis löst ein Dependency-Injection-Container Instanzen eines bestimmten Typs auf. Dafür ist ein eindeutiger Bezeichner nötig. Das kann ein String sein, aber auch ein Interface. Das [Microsoft Extensibility Framework](http://mef.codeplex.com/) (MEF) etwa verwendet Interfaces zur Auflösung. Mit MEF bekommt man recht einfach eine Reihe von Komponenten, die ein bestimmtes Interface implementieren (z. B. eine Art *IPlugin*-Interface).

Das Problem, das ich sah: In der Codebasis gibt es nur wenige gemeinsame Interfaces. Statt alle Typen eines bestimmten Interface zu sammeln, werden dedizierte Interfaces verwendet, um bestimmte Instanzen von Typen aufzulösen. Nutzt man Interfaces auf diese Weise, liegt der Fokus aber darauf, Typen anhand ihrer Interfaces zu identifizieren, und nicht darauf, Interfaces als Verträge zu verwenden.

Zurück zur Frage, wie man die Schnittstellenvererbung gestaltet: Wir kamen auf zwei alternative Ansätze, beide durchaus zulässig, aber mit sehr unterschiedlichen Designzielen.

![Implementing or Inheriting interfaces](/assets/img/blog/2012/07/interfaces31.png)

Beim linken Ansatz erben zwei Typen vom selben Basistyp, der ein bestimmtes Interface implementiert. Beide Typen implementieren außerdem ein weiteres Interface, erfüllen also denselben Vertrag. Beim rechten Ansatz erben ebenfalls beide Typen von denselben Interfaces. Zwar führen am Ende beide Ansätze zu ~~demselben~~ einem ähnlichen Ergebnis, in der Semantik gibt es aber einen deutlichen Unterschied.

Ausgehend von beiden Ansätzen kamen wir auf zwei mögliche Lösungen für eine .NET-Implementierung. Das mag euch recht akademisch vorkommen, es macht aber einen ziemlichen Unterschied, wie man diese Typen verwendet.

![Inheriting Interfaces vs Implementing Interfaces](/assets/img/blog/2012/07/interfaces41.png)

Wie im vorigen Beispiel führen beide Ansätze zu zwei identisch implementierten Klassen. Beide Implementierungen weisen jedoch semantische Unterschiede auf, die man am besten sieht, wenn man die Verwendung dieser Klassen betrachtet. Im linken Beispiel könnte man über eine typisierte Liste von *IAlgorithm* iterieren und die vom Interface *IDisposable* geforderte Methode *Dispose* aufrufen. Diese Implementierung ist offensichtlich kontravariant. Nach dem rechten Schema kann man zwar ebenfalls über die Liste iterieren, muss die konkrete Instanz aber erst nach *IDisposable* casten, bevor man auf *Dispose* zugreifen kann. Das ist zwar immer noch kontravariant, implizit aber nicht möglich.

Nun stellt sich die Frage, wann man den ersten und wann den zweiten Ansatz verwendet. Interfaces, die von anderen Interfaces erben, sind absolut zulässig, wenn man die Frage, ob der eigene Typ eine Art davon ist, mit Ja beantworten kann. Im gegebenen Beispiel ist jeder Algorithmus ein *IDisposable*. Keine Ausnahme, keine Ausrede. Wählt man den zweiten Ansatz, sollte man die Frage, ob der Typ einen bestimmten Vertrag erfüllen muss, mit Ja beantworten können. Müssen nur einige Algorithmen den Vertrag des Interface *IDisposable* erfüllen und ist ein Algorithmus nicht grundsätzlich ein *IDisposable*, ist der zweite Ansatz vielleicht der richtige. Jeder Algorithmus ist dann weiterhin ein *IAlgorithm*, aber nur einige implementieren das Interface *IDisposable*.

Vielleicht erscheint euch das offensichtlich, ich sehe aber immer noch recht erfahrene Entwickler, die erhebliche Probleme haben, passende Vererbungsstrukturen zu wählen. Das reicht vom völligen Verzicht auf Vererbung bis zu den komplexesten Vererbungsstrukturen, die man in seinem Programmiererleben je gesehen hat. Es gibt kein Richtig oder Falsch, aber vielleicht eine beste Lösung für euer Problem. Zögert also nie, euer aktuelles Design zu hinterfragen und nach einem besseren Ansatz zu suchen.
