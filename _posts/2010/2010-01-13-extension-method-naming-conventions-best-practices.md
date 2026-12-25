---
title: "Best Practices für die Benennung von Extension Methods"
date: 2010-01-13 22:24:03
tags: [".net", "best practice"]
description: "Mit dem .NET Framework 3.5 wurden für .NET-Entwickler die Extension Methods eingeführt. Das Konzept der Extension Methods erlaubt es …"
---

Mit dem .NET Framework 3.5 wurden für .NET-Entwickler die [Extension Methods](http://msdn.microsoft.com/en-us/library/bb383977.aspx) eingeführt. Das Konzept der Extension Methods erlaubt es,

> “\[… \] ‘add’ methods to existing types without creating a new derived type, recompiling, or otherwise modifying the original type.”

Am häufigsten begegnen einem Extension Methods in den Standardabfrageoperatoren von LINQ, sie bieten aber noch viele weitere Möglichkeiten. Eine Frage, die sich dabei stellt, ist die richtige Benennung von Extension Methods und ihren Klassen.

Die Signatur einer Extension Method unterscheidet sich leicht von einer gewöhnlichen, da dem ersten Parameter der Modifier *this* vorangestellt ist:

``` text
public static int WordCount(this string that)
```

Zu Namenskonventionen habe ich nicht viel gefunden, meist nur zur [Benennung der Methoden](http://blogs.microsoft.co.il/blogs/ariel/archive/2009/10/07/extension-methods-coding-convention.aspx) selbst, zu ihrer [Organisation](http://stackoverflow.com/questions/1226189/best-practices-c-extension-methods-namespace-and-promoting-extension-methods) oder dazu, [was man mit ihnen nicht tun sollte](http://stackoverflow.com/questions/321921/is-it-ok-to-write-my-own-extension-methods-in-the-system-namespace). Wer Robert C. Martins [Clean Code](http://www.amazon.de/gp/product/0132350882?ie=UTF8&tag=aheilde-21&linkCode=as2&camp=1638&creative=6742&creativeASIN=0132350882) gelesen hat, weiß, dass die Benennung eine wesentliche Grundlage für sauberen Code ist. Ich habe viel Code innerhalb und außerhalb von Microsoft gelesen, aber niemanden gesehen, der allgemeinen Richtlinien folgt. Es mag gruppenspezifische Konventionen geben, aber nichts, was die Mehrheit der Entwickler anzuwenden scheint.

**1. Den Typparameter that nennen**

Das wirkt sehr merkwürdig, den Typparameter *that* zu nennen hat aber durchaus Charme. Beim Lesen der Signatur erkennt man sofort den Typparameter, und beim Lesen des Methodenrumpfs weiß man immer, dass dies der Typ ist, für den die Erweiterung geschrieben wurde. Nach dem Lesen vieler Extension Methods fand ich diejenigen, die dieser Konvention folgen, sehr angenehm zu lesen.

``` text
public static int WordCount(this string that)
```

**2. Für jeden Typ eigene statische Klassen anlegen**

Egal, ob ihr die Extension Methods in eine eigene Bibliothek, in einen bestimmten Unterordner eures Projekts oder irgendwohin legt:

a\) Legt für jede Klasse mit Extension Methods eine eigene Datei an.<br /> b) Legt für jede Gruppe von Extension Methods eines bestimmten Typs eine eigene Klasse an.

Folgt man diesen einfachen Regeln, ergibt sich die Benennung der Klassen fast von selbst. Sammelt man dagegen alle Extension Methods in einer einzigen Klasse (oder Datei), hat man im Laufe der Zeit womöglich viel überflüssigen Code. Durch Umschreiben und Refactoring können manche Erweiterungen überflüssig werden, oder die erweiterten Klassen gibt es im Projekt gar nicht mehr. Eigene Dateien machen die Pflege der Codebasis deutlich einfacher.

![Classes for Extension Methods](/assets/img/blog/2010/01/image_d2f6741b-330f-4c1d-9c7a-7da9a45d7ba3.png)

**3. Das Suffix Extension verwenden**

Bei der täglichen Arbeit haben wir festgestellt, dass das Suffix *Extension* im Klassennamen die Bedeutung der Klasse gut vermittelt. Es zeigt klar, dass man es mit einer Sammlung von Erweiterungen zu tun hat. Im [Object Browser](http://msdn.microsoft.com/en-us/library/exy1facf(VS.100).aspx) von Visual Studio zum Beispiel erkennt man leicht die Klassen, die Extension Methods bereitstellen.

``` text
public static class StringExtension
{
    public static int CountWords(this string that)
    {
        ...
    }
}
```

**4. Benennen, was erweitert wird**

Es scheint eine gute Praxis zu sein, Klassen nach dem zu benennen, was sie erweitern. Folgt man den vorigen beiden Richtlinien, ergibt sich das von selbst. Außerdem ist der Code gut lesbar und leicht verständlich. In der Praxis sind wir auf verschiedene Konflikte mit bestehenden Namensrichtlinien gestoßen. Extension Methods sind ein relativ neues Konzept, da sind solche Konflikte zu erwarten. Das Folgende zeigt einen davon:

![Naming conventions for Extension Methods](/assets/img/blog/2010/01/image_1468b026-290c-4ee1-8ea5-9e94ec49238a.png)

Per Konvention beginnen Namen von Interfaces mit einem großen 'I', so auch *ICalculator*. Nach den obigen Richtlinien könnte man überlegen, die Klasse mit den Extension Methods für das Interface *ICalculator* einfach *CalculatorExtension* zu nennen. In diesem Fall erscheint es sinnvoll, die Konvention für Interfaces zu vernachlässigen:

Folglich stellt *ICalculatorExtension* Extension Methods für den Typ *ICalculator* bereit und *CalculatorExtension* solche für den Typ *Calculator*. Dieser Ansatz macht die Codebasis nicht nur wartbarer, neue Teammitglieder finden sich darin auch schneller zurecht.

Es gibt viele Gründe für und gegen Namenskonventionen für Extension Methods. Wer [Reactive Extensions for .NET](http://msdn.microsoft.com/de-de/devlabs/ee794896(en-us).aspx) schreibt, für den wird es womöglich noch komplizierter, da man dann viele Extension Methods für ganz bestimmte Zwecke schreibt. Für gewöhnliche Codebasen können die genannten Richtlinien aber helfen, gut lesbaren, wartbaren und sauberen Code zu entwickeln.
