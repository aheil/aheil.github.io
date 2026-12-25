---
title: "Ein einfaches Vedea-Beispiel"
date: 2009-12-04 17:20:09
tags: ["visualization", "microsoft research"]
description: "Mein Kollege Martin Calsyn von Microsoft Research in Cambridge hat kürzlich das zweite Projekt enthüllt, an dem wir im Computational Science Laboratory bei Microsoft Research in …"
---

![Vedea](/assets/img/blog/2009/12/vedea_img_d5fe3595-2c9c-4a66-a622-fc7be5c7a638.png)Mein Kollege Martin Calsyn von Microsoft Research in Cambridge hat kürzlich das zweite Projekt [enthüllt](http://blogs.msdn.com/martinca/archive/2009/12/03/introducing-the-microsoft-visualization-language.aspx), an dem wir im Computational Science Laboratory bei Microsoft Research in Cambridge, UK arbeiten. Die Microsoft Visualization Language mit dem Codenamen [Vedea](http://research.microsoft.com/Vedea) ist eine experimentelle Sprache für interaktive Infografiken und Datenvisualisierungen. Sie richtet sich zunächst an Nicht-Programmierer, bietet aber auch anspruchsvolle Funktionen wie LINQ für erfahrene Entwickler, wie Martin in seinem Beitrag zeigt.

Öffentlich vorgeführt wurde Vedea erstmals auf der [PDC09](http://microsoftpdc.com/). Die dort gezeigte Demo visualisiert den weltweiten IP-Verkehr, aufgezeichnet über einen Zeitraum von 24 Stunden. Die Daten liegen in einer gewöhnlichen CSV-Datei und enthalten Quelle, Ziel, geografische Koordinaten, IP-Nummern, die Uhrzeit und einige weitere statistische Informationen.

![Example Source Data](/assets/img/blog/2009/12/image_2.png)

Die Daten selbst sind eher unspektakulär und vor allem für statistische Auswertungen nützlich. Mit Vedea ist es aber relativ einfach, sie ansprechend zu visualisieren. Bevor ihr weiterlest, beachtet bitte, dass die Sprache noch in Entwicklung ist und das Beispiel nur den Stand zur Zeit der PDC09 zeigt.

``` text
img = LoadImage("world.png");
Scene.Add(new Vedea.Image(img, 0, 0));

for (i=0; i<len; i=i+1) {
  b = Noise(i*255);
  Stroke(20, 0, 0, b);

  x1 = csv.SourceLon[i];
  y1 = cvs.SourceLat[i];
  x2 = cvs.DestLon[i];
  y2 = csv.DestLat[i];
  c = new Vedea.Curve(x1-10, y1-b, x1, y1, x2, y2, x2, y2-b);
  Scene.Add(c);
}
```

Die ersten beiden Codezeilen laden ein Hintergrundbild. Danach wird das Bild zur aktuellen Szene hinzugefügt. Das *Scene*-Objekt beschreibt die Standardleinwand, auf der man zeichnet. Hier zeigen sich die objektorientierten Fähigkeiten von Vedea. Da Vedea eine dynamische Sprache auf Basis der DLR ist, muss man den Typ des Bildobjekts nicht deklarieren.

In den nächsten Zeilen folgt eine einfache for-Schleife, die über alle Zeilen der Quelldaten läuft. Die Datendatei wurde vorher ähnlich wie das Bild in ein Objekt namens *csv* geladen, und *len* hat einen Wert von ungefähr 100.000. Ja, wir zeichnen und verwalten hier also etwa 100.000 Primitive. Die meisten Sprachfunktionen in Vedea lassen sich imperativ oder deklarativ verwenden. Noise ist zum Beispiel eine eingebaute Funktion, die eine Zufallszahl (zwischen 0.0 und 1.0) auf Basis einer eindimensionalen [Perlin-Noise](http://en.wikipedia.org/wiki/Perlin_noise)-Funktion liefert. Damit erzeugen wir für unsere Visualisierung einen weichen Farbverlauf mit einem Alphakanal von 20.

*![Vedea Curve](/assets/img/blog/2009/12/curve_9f11c151-ca7e-4d5c-812d-f3defe814574.png) Stroke* wird deklarativ verwendet, um die Strichfarbe für alle danach gezeichneten Primitive zu setzen. Die nächsten vier Zeilen lesen einfach die x- und y-Koordinaten. Schließlich wird eine Kurve gezeichnet und zur aktuellen Szene hinzugefügt. Der erste und der letzte Punkt sind Kontrollpunkte, die die Krümmung bestimmen, während der zweite und dritte den tatsächlichen Start- und Endpunkt der Kurve beschreiben. Natürlich kann auch das Primitiv *Curve* imperativ, deklarativ (oder beides) verwendet werden:

``` text
Stroke(255, 0, 0);
Scene.Add(new Vedea.Curve(5, 26, 5, 26, 73, 24, 73, 61));
Stroke(0, 0, 0);
Curve(5, 26, 73, 24, 73, 61, 15, 65);
Stroke(255, 0, 0);
Curve(73, 24, 73, 61, 15, 65, 15, 65);
```

Im ursprünglichen Beispiel nutzen wir den zuvor erzeugten Zufallswert *b* auch, um die Kontrollpunkte der Kurven passend zur Farbe zu variieren. Führen wir das Beispiel aus (denkt daran, wir setzen auf die DLR und kompilieren daher nicht), bekommen wir endlich unsere Visualisierung.

![Vedea Vizualization](/assets/img/blog/2009/12/image_4.webp)

In seinem [Beitrag](http://blog.seattlepi.com/microsoft/archives/187105.asp?source=rss) schrieb Nick Eaton

> “*Users of Vedea obviously need to have some background in coding.*”

Das stimmt nicht unbedingt, wie das Beispiel oben zeigen dürfte. Mit dem deklarativen Stil der Sprache lassen sich relativ einfach ansprechende Visualisierungen erstellen, mit nur wenig Wissen über Programmstrukturen und Technologien wie DirectX, GDI+ oder WPF. Wie im Beispiel zu sehen, liegt es in der Natur von Vedea, viele Fehler zu verzeihen, was den Einstieg von Anfang an leicht macht.

Vedea ist ein Forschungsprojekt des Computational Science Laboratory bei Microsoft Research in Cambridge, UK und noch in Entwicklung. Das hier gezeigte Beispiel entspricht dem Stand, der auf der PDC09 öffentlich vorgestellt wurde. Da das Projekt weiterläuft, kann sich die Sprache verändern, neue Funktionen können hinzukommen und andere wegfallen.
