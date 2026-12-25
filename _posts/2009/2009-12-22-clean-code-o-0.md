---
title: "Clean Code: o = 0"
date: 2009-12-22 13:54:07
tags: ["software engineering", "clean code"]
description: "Ich stimme nicht unbedingt allen Aussagen in Clean Code von Robert C. Martin zu. Einen Abschnitt hielt ich für völlig überflüssig, nämlich eine Aussage über irreführende Namen …"
---

Ich stimme nicht unbedingt allen Aussagen in [Clean Code](http://www.amazon.de/gp/product/0132350882?ie=UTF8&tag=aheilde-21&linkCode=as2&camp=1638&creative=6742&creativeASIN=0132350882) von Robert C. Martin zu. Einen Abschnitt hielt ich für völlig überflüssig, nämlich eine Aussage über irreführende Namen:

> *“A truly awful example of disinformative names would be the use of lower-case L or uppercase O as variable names, especially in combination. The problem, of course, is that they look almost entirely like the constants one and zero, respectively.”*

Das zugehörige Beispiel lautet:

``` text
int a = 1;
if (O == 1)
  a = 01;
else
  l = O1;
```

Bisher dachte ich, es sei offensichtlich, solchen Code nicht zu schreiben. In diesen Tagen bin ich aber auf ähnlichen Code gestoßen.

``` text
for (int o = 0; o < args.NewItems.Count; o++)
{
 string s = args.NewItems[o].ToString();
 ...
}
```

Wo liegt das Problem? Der Variablenname *o* wird für einen Zähler verwendet und mit 0 initialisiert. Das ist schon schwer zu lesen, zudem könnte *o* darauf hindeuten, dass wir es mit einem Objekt zu tun haben. Wer den Code nur überfliegt, könnte also meinen, er iteriere über eine Menge von Objekten. Verstärkt wird das durch die Verwendung der Property *NewItems*, da Objektreferenzen in .NET häufig genutzt werden, um z. B. ein Schlüssel-Wert-Paar in Collections aufzulösen.

Verwendet man eine Zählvariable ohne eigene Bedeutung, sollte man gängige Namen wie *i* oder *j* nehmen, die allgemein als Zählvariablen erkannt werden.

``` text
for (int i = 0; i < args.NewItems.Count; i++)
{
 string s = args.NewItems[i].ToString();
 ...
}
```

Das ist nur eine kleine Änderung, verbessert die Lesbarkeit des Codes aber bereits.

\<pre\>

int a = 1;<br /> if (O == 1)<br /> a = 01;<br /> else<br /> l = 01,

\</pre\>
