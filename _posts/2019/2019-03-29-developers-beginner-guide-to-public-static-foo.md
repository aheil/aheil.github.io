---
title: "Public Static Foo: ein Leitfaden für Programmieranfänger"
date: 2019-03-29 21:16:02
tags: ["coding"]
description: "Kürzlich haben wir unsere Studierenden gebeten, in Java eine einfache Methode zu schreiben, die zurückgibt, ob eine gegebene Zahl eine Primzahl ist oder nicht. Zur Aufgabe gehörte …"
---

Kürzlich haben wir unsere Studierenden gebeten, in Java eine einfache Methode zu schreiben, die zurückgibt, ob eine gegebene Zahl eine Primzahl ist oder nicht.

Zur Aufgabe gehörte eine Liste von Anforderungen, die die Studierenden erfüllen mussten. Beim Korrigieren merkte ich jedoch, dass vielen Anfängern einige Konzepte nicht ganz klar sind, selbst wenn sie vorher behandelt wurden. Das sind Dinge, die ein erfahrener Entwickler ~~manchmal~~ oft vergisst, weil er diese Konzepte jahrelang verwendet hat und sie ihm in Fleisch und Blut übergegangen sind.

Schauen wir uns an, was gefragt war:

1.  Implementiere eine Methode, die zurückgibt, ob eine gegebene Zahl eine Primzahl ist oder nicht.
2.  Die Methode muss für Aufrufer außerhalb der aktuellen Klasse zugänglich sein.
3.  Die Methode muss aufgerufen werden können, ohne dass die entsprechende Klasse instanziiert wird.
4.  Nenne die gegebene Zahl 'n'.

Diese Punkte zielten vor allem auf das Verständnis der bisher vermittelten Grundkonzepte der Programmiersprache.

Es gibt verschiedene Ansätze, um eine Zahl auf Primalität zu testen. Im gegebenen Beispiel verwenden wir die [einfache Optimierung mit 6k +/- 1](https://en.wikipedia.org/wiki/Primality_test).

``` text
public static boolean isPrime(int n) {
  if (n <= 3)
    return (n > 1);

  if (n % 2 == 0 || n % 3 == 0)
    return false;

  int i = 5;
  while (i * i <= n) {
    if (n % i == 0 || n %  (i+2) == 0)
      return false;
    i = i + 6;
  }
  return true;
} 
```

Bei den "erfundenen" Algorithmen waren wir sehr nachsichtig, bei den Sprachkonzepten und der Syntax in den Lösungen dagegen sehr streng. Punkt vier der Aufgabenliste sollte allerdings klar sein. Das Ding heißt 'n'.

Ich habe eine ganze Weile darüber nachgedacht und versucht, Erklärungen für die verschiedenen Probleme zu finden, die ich in den Lösungen gesehen habe.

## Methoden und Rückgabewerte

Rückgabewerte. Gefragt war eine Methode, die zurückgibt, ob eine gegebene Zahl eine Primzahl ist oder nicht. Zuerst muss man den Typ des Rückgabewerts festlegen. Im gegebenen Beispiel war es *boolean*. Einfach weil man *ja* oder *nein* zurückgeben will oder, wie man beim Programmieren sagt, *true* oder *false*.

``` text
public static boolean isPrime(int n) {
  ...
  return false;
  ... 
  return true;
}
```

Außerdem muss man sicherstellen, dass alle Ausführungspfade der Methode eine *return*-Anweisung enthalten. Der zurückgegebene Wert ist entweder *true* oder *false*.

Für Programmierneulinge ist das Konzept von Methoden, Funktionen und so weiter nicht immer intuitiv. In diesem Fall greife ich meist auf einfache Mathematik zurück. Ich zeige eine mathematische Funktion wie ***f(x) = x + 1***. Wer ein wenig Mathematik kann, dem sollte klar sein, was diese Funktion tut. Man gibt einen Wert für x an und erhält einen um eins erhöhten Wert. Das schreibe ich dann als Code auf.

``` text
int f(int x) {
  return x + 1;
}
```

Damit ist die allererste Methode geschrieben. Sie tut genau das, was die mathematische Funktion zuvor getan hat. Gut gemacht. Das feiere ich meist mit meinen Studierenden.

Dabei ist es egal, ob wir über objektorientierte oder funktionale Programmiersprachen reden. Die Idee hinter Methoden und Funktionen ist immer dieselbe. Die Syntax unterscheidet sich von Sprache zu Sprache, das Konzept bleibt gleich.

Danach erweitere ich dieses Beispiel zur mathematischen Formel ***f(g(x)) = x + 1 mit g(x) = x \*2***. Wieder zeige ich, wie beide Methoden als Code aussehen würden.

``` text
int g(int x) {
  return x * 2;
}

int f(int x) {
  return x +1;
}
```

Nun schreibe ich ein paar Zeilen auf, um zu zeigen, wie das funktioniert.

``` text
int x = 5; 
int y = f(g(x));
```

Die meisten Compiler würden sich zwar weigern, das ohne zusätzlichen syntaktischen Zucker zu übersetzen, den Studierenden sollten die Konzepte nun aber recht klar sein.

## Zugriff: Privateigentum und öffentliche Dienste

Wer noch nicht ans Programmieren gewöhnt ist, dem kann das Thema Zugriff ziemliche Kopfschmerzen bereiten. Wer darf worauf zugreifen? Mit der Zeit versteht man Konzepte wie Information Hiding, Kapselung oder Abstraktion. Alle diese Konzepte nutzen Zugriffsrechte. Zwar gibt es in den verschiedenen Programmiersprachen leicht unterschiedliche Bedeutungen und Schlüsselwörter, die Idee ist aber immer dieselbe. Es gibt zwar ein [Tutorial für Java](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html), trotzdem ist das für alle, die Programmieren lernen, sehr schwer zu verstehen.

Ich versuche meist, Beispiele aus der realen Welt zu finden: das **öffentliche** (public) Telefon, ein Telefon in der Wohnung, das durch Wände und Türen **geschützt** (protected) ist und nur von Familienmitgliedern benutzt wird, und mein **privates** (private) iPhone.

Oder auch **öffentliche** Dienste, die jeder nutzen darf, **geschützte** Kurse nur für deren Teilnehmer und **privates** Eigentum, auf das niemand außer mir zugreifen darf.

Mir wurde klar, dass diese Konzepte für Menschen, deren Muttersprache nicht Englisch ist, etwas schwieriger sind, bis ich die obigen Beispiele besprach, was bis zu einem gewissen Punkt auch die Übersetzung einschließt.

## **Static: einfach benutzen**

Ich weiß nicht einmal, wo ich anfangen soll, das jemandem zu erklären, der mit Objektorientierung und höheren Programmiersprachen nicht vertraut ist. Ich kam von Assembler, C, Pascal, BASIC und LISP zu Perl, C++ und schließlich zu Java und .NET (VB, C#, etwas F#), etwas Ruby, Python und verschiedenen anderen Sprachen, die mir gerade nicht einfallen.

Ich fand

> The static keyword denotes that a member variable, or method, can be accessed without requiring an instantiation of the class to which it belongs.

und

> In C# terms, “static” means “relating to the type itself, rather than an instance of the type”. You access a static member using the type name instead of a reference or a value, e.g. *Guid.NewGuid().*<br />

und zum Teufel, ja, das erklärt einem Neuling alles. Also erkläre ich es auf eine sehr einfache, aber ungenaue Weise: *Steht das Schlüsselwort static an einer Methode, kann man den Code einfach ausführen. Steht es an einer Variablen, kann man die Variable einfach benutzen.* Bis zu einem gewissen Punkt kann man sich static als "einfach benutzen" vorstellen.

Falls ihr neu in der Programmierung seid und auf diesen Artikel stoßt, hoffe ich, dass er hilft.

## tl;dr

Eine Kurzfassung gibt es nicht. Versucht einfach einmal, jemandem ohne jede Ahnung vom Programmieren public static foo zu erklären.
