---
title: "Average Performance Counter in .NET verstehen"
date: 2012-08-03 16:27:24
tags: [".net", "how-to"]
description: "Für mein aktuelles Projekt musste ich kürzlich eine einfache Möglichkeit schaffen, Performance Counter in .NET hinzuzufügen und zu verwenden. Bei der Arbeit an der Codebasis …"
---

Für mein aktuelles Projekt musste ich kürzlich eine einfache Möglichkeit schaffen, [Performance Counter in .NET](http://msdn.microsoft.com/en-us/library/system.diagnostics.performancecounter%28v=vs.110%29.aspx) hinzuzufügen und zu verwenden. Bei der Arbeit an der Codebasis implementierte ich verschiedene Counter als Beispiele dafür, wie man die neue Infrastruktur nutzt und Counter in der Codebasis implementiert.

Während ich mich mit Performance Countern beschäftigte, stieß ich auf eine ganze Reihe von Beiträgen und Artikeln, die die Verwendung der Klassen [AverageTimer32 und AverageTimer64](http://msdn.microsoft.com/en-us/library/system.diagnostics.performancecounter.aspx) beschreiben. Alle Beispiele dort schienen jedoch falsch zu sein. Eines davon war eine [Frage](http://stackoverflow.com/questions/9710463/averagetimer32-counter-value-becomes-zero), die ich auf stackoverflow.com beantwortet habe und die zu diesem Beitrag führte.

Im Grunde schlagen alle Beispiele, die ich gesehen habe, vor, eine Reihe von Messwerten in den erwähnten Counter zu werfen, in der Erwartung, dass er deren Durchschnitt liefert. Der *AverageTimer32/64* berechnet jedoch nicht den Durchschnitt aller durchgeführten Messungen. Stattdessen liefert er das Verhältnis der Messwerte zur Zahl der angegebenen Operationen.

Um zu verstehen, wie der *AverageTimer32/64* funktioniert, hilft es, die Formel dahinter zu verstehen. Das beantwortet auch die Frage, warum man für einen *AverageTimer32/64* eine *AverageBase* braucht.

Der *AverageTimer32/64* beruht auf folgender Formel:

``` text
((N1 - N0) / F) / (B1 - B0)
```

mit<br /> *N<sub>1</sub>* aktueller Messwert zum Zeitpunkt t (an den *AverageTimer32/64* übergeben)<br /> *N<sub>0</sub>* vorheriger Messwert, bei t - 1 (an den *AverageTimer32/64* übergeben)<br /> *B<sub>1</sub>* aktueller Zähler bei t (an die *AverageBase* übergeben)<br /> *B<sub>0</sub>* vorheriger Zähler, bei t - 1 (an die *AverageBase* übergeben)<br /> *F* Faktor zur Berechnung von Ticks/Sekunde

Kurz gesagt nimmt die Formel die aktuelle Zeit in Ticks und zieht die zuvor übergebene ab. Teilt man das Ergebnis durch den Faktor F, erhält man die Zeit, die die Operation seit der letzten Messung bei t-1 gelaufen ist. Üblicherweise beträgt dieser Faktor 10.000.000 Ticks pro Sekunde.

Nun teilt man durch den aktuellen Base-Zähler abzüglich des vorherigen. Üblicherweise ergibt das eins. Als Ergebnis erhält man die durchschnittliche Zeit der Operation für eine einzelne Messung.

Mit der *AverageBase* kann man nun mehrere Messpunkte überspringen. Denkt an einen Fall, in dem man den Counter nur bei jeder zehnten Operation setzen kann. Seit der letzten Messung würde man den *AverageTimer32/64* um die neue Zeitmessung für alle zehn Operationen erhöhen und die *AverageBase* um zehn. Am Ende erhält man die durchschnittliche Zeit für eine Operation (auch wenn man über alle zehn Aufrufe hinweg gemessen hat).

In den meisten Beispielen wird diesem Counter eine Reihe von Zeitspannen übergeben, um einen Durchschnitt zu berechnen. Nehmen wir eine Zahlenreihe wie 10, 9, 8, 7, 6 und erhöhen die *AverageBase* bei jeder dieser Zahlen um 1.

Für die zweite Messung erhält man folgendes Ergebnis:

(9 - 10) / F / (1 - 0) = -1 / F / 1

Setzt man F der Einfachheit halber auf 1, ergibt sich -1. Liefern die Messungen meist ähnliche Ergebnisse, landet man bei einer großen Zahl von Experimenten bei einem Durchschnittswert nahe null.

Im vorigen Beispiel wären die richtigen Werte dagegen 10, 19, 27, 34, 40. Dasselbe Beispiel zeigt nun ein anderes Ergebnis.

(19 - 10) / F / (1 - 0) = 9 / F / 1

Ist F wieder 1, erhält man für die zweite Messung eine durchschnittliche Zeit von 9. Wie die Formel zeigt, muss jeder gemessene Wert größer sein als der vorige, um den gezeigten Effekt zu vermeiden.

Dazu kann man eine globale Stopwatch verwenden. Statt sie neu zu starten, ruft man für jede Messung *Start()* auf, nicht *Restart()*. Wie oben gesehen, berechnet der Counter die Zeitdifferenz intern. So erhält man korrekte Messungen.

``` text
public void Compute() 
{ 
    _stopwatch.Start(); // do not restart the Stopwatch used for average counters

    
    // code to be measured
    // ...
 

    _stopwatch.Stop();

    
    _avgTimeCounter.IncrementBy(_stopwatch.ElapsedMilliseconds); 
    _avgTimeCounterBase.Increment();
}
```

![PerformanceCounterDe](/assets/img/blog/2012/08/PerformanceCounterDe.png)

Auch wenn er *AverageTimer32/64* heißt, ist dieser Counter-Typ nicht streng auf Zeit beschränkt. Man kann ihn für die unterschiedlichsten Messungen verwenden, zum Beispiel für 404-Antworten im Verhältnis zur Gesamtzahl der HTTP-Requests, für Übertragungsraten von Datenträgern und so weiter.
