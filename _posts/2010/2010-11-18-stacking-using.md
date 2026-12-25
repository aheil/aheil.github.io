---
title: "using-Anweisungen stapeln"
date: 2010-11-18 09:35:41
tags: [".net", "clean code", "coding", "c#"]
description: "Vor ein paar Tagen hat mich Benjamin auf eine Funktion in C# hingewiesen, die ich noch nicht kannte. Man kann using-Anweisungen stapeln. Im Folgenden zeige ich ein Beispiel, bei …"
---

Vor ein paar Tagen hat mich [Benjamin](http://www.ticklishtechs.net/) auf eine Funktion in C# hingewiesen, die ich noch nicht kannte. Man kann **using-Anweisungen stapeln**. Im Folgenden zeige ich ein Beispiel, bei dem das sehr praktisch ist.

Kürzlich arbeitete ich an einem Projekt, in dem wir große Textdateien verarbeiten mussten (mit groß meine ich jeweils 14 GB). In einem Vorverarbeitungsschritt haben wir die Dateien bereinigt, jede Zeile verarbeitet und gegen eine Reihe von Regeln validiert und dann entweder in eine Ausgabedatei oder eine temporäre Datei für weitere Verarbeitungsschritte geschrieben. Wegen der Komplexität der Validierung entschieden wir uns für ein kleines C#-Programm.

Schnell und bequem ging das mit einer Reihe von **StreamReadern** und **StreamWritern** und using-Anweisungen zum Lesen und Schreiben der Dateien. Wie [Anoop](http://amazedsaint.blogspot.com/) angemerkt hat, gehört **der Verzicht auf using** zu den [häufigen Fehlern, die .NET-Entwickler vermeiden sollten](http://amazedsaint.blogspot.com/2010/02/top-5-common-programming-mistakes-net.html). Mit verschachtelten using-Anweisungen sah der Code am Ende etwa so aus wie im folgenden Beispiel.

``` text
using (StreamReader reader = new StreamReader(@"c:input.txt"))
{
    using (StreamWriter successWriter = new StreamWriter(@"c:success.txt"))
    {
        using (StreamWriter failWriter = new StreamWriter(@"c:fail.txt"))
        {
            // all the magic happens here
        }
    }
}
```

So würden viele Entwickler den Code schreiben, und ein Blick in die MSDN-Dokumentation zu [using-Anweisungen](http://msdn.microsoft.com/en-us/library/yh598w02%28v=VS.100%29.aspx) legt nahe, dass man es so macht. Die C# 4.0 Language Specification gibt aber einen Hinweis darauf, dass mehr möglich ist.

> *For a using statement stmt of the form:*
>
> *using ( resource-acquisition ) embedded-statement*
>
> *The definite assignment state of v at the beginning of resource-acquisition is the same as the state of v at the beginning of stmt.*
>
> *The definite assignment state of v on the control flow transfer to embedded-statement is the same as the state of v at the end of resource-acquisition.*

Nicht offensichtlich ist, dass man using-Anweisungen über einem gemeinsamen Codeblock stapeln kann. In diesem Fall ist das embedded-statement eine weitere using-Anweisung. Das ist nichts anderes als das, was die meisten von uns mit verschachtelten for- und foreach-Schleifen tun. Es ist also keine neue Funktion von C#, sondern etwas, worüber man vielleicht noch nicht nachgedacht hat.

``` text
using (StreamReader reader = new StreamReader(@"c:input.txt"))
using (StreamWriter successWriter = new StreamWriter(@"c:success.txt"))
using (StreamWriter failWriter = new StreamWriter(@"c:fail.txt"))
{
    // all the magic happens here
}
```

So geschrieben, enthält der Code deutlich weniger Rauschen und Einrückungen, die Ressourcenbelegung steht dicht beieinander, und es lohnt sich auf jeden Fall, das im Hinterkopf zu behalten.
