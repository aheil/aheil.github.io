---
title: "Höhere Paare mit Processing"
date: 2011-08-14 21:37:20
tags: ["visualization", "processing", "statistics"]
description: "Gestern hatte ich nach sehr langer Zeit wieder einmal eine Pokerrunde mit zwei guten Freunden. Vor ein paar Jahren haben wir angefangen, Texas Hold'em zu spielen, als Informatiker …"
---

Gestern hatte ich nach sehr langer Zeit wieder einmal eine Pokerrunde mit zwei guten Freunden. Vor ein paar Jahren haben wir angefangen, Texas Hold'em zu spielen, als Informatiker natürlich nur wegen der Mathematik und Statistik.

![Four of a Kind](/assets/img/blog/2011/08/ae586e115ec940a2bd8fda6323374e09_7.jpg)Beim gestrigen Spiel hatten wir eine großartige Hand: ein Pocket Pair Siebener gegen ein Pocket Pair Asse. Mit Flop und Turn kamen zwei weitere Siebener, was mir einen Vierling und letztlich den Pot einbrachte. Danach unterhielten wir uns nett darüber, wann und wie man ein Pocket Pair spielt, denn mit höchstens drei Spielern am Tisch würde man es meist bis zum Ende spielen. Mit der gestrigen Hand im Kopf interessierten mich aber die Statistik und die Wahrscheinlichkeit, dass mein Gegner ein höheres Paar als 77 hat.

Das schien mir heute eine schöne Übung zu sein, um es mit [Processing](http://processing.org) zu visualisieren. Wie für jede Visualisierung brauchte ich Daten. Also nahm ich die passende Wahrscheinlichkeitstabelle von der Wikipedia-Seite [Poker probability](http://en.wikipedia.org/wiki/Poker_probability_(Texas_hold_'em)).

Die Visualisierung selbst ist unkompliziert: Sie zeichnet die Wahrscheinlichkeiten, die Achsen und schließlich die Beschriftungen. Die Achsen zeichne ich nach den Wahrscheinlichkeitskurven, damit sie über allen anderen Elementen liegen.

``` text
void draw()
{
    for(int col = 1; col < colCount; col++) {
      drawProbability(col);
    }
    drawAxis();
    drawLabels();
}
```

Das Ergebnis sieht dann so aus. Tatsächlich erkennt man, dass in einem Spiel mit drei Leuten die Wahrscheinlichkeit für ein höheres Paar bei nur 12 % liegt, selbst wenn man ein Pocket Pair Zweier hält.

![Processing chart for Poker Probabilities holding a Pair](/assets/img/blog/2011/08/20110814probability.png)

Natürlich könnte man ein solches Diagramm auch mit Microsoft Excel erstellen, und Raketenwissenschaft ist diese Visualisierung nicht. Es war aber eine schöne Übung, um meine Processing-Kenntnisse aufzufrischen. Die Position der Beschriftungen richtet sich nach der Größe der Zeichenfläche und der Länge des Textes, und auch die Farbe wird abhängig von der Zahl der Gegner dynamisch gewählt. Das ganze Beispiel gibt es unter [http//aheil.codeplex.com](http://aheil.codeplex.com).
