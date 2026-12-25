---
title: "Programmieren lehren: Wo die Unterschiede liegen"
date: 2019-08-22 09:00:23
tags: ["thoughts", "teaching"]
description: "Vor einigen Wochen begann ich in meinem Twitch-Projekt mit Live-Coding. Hauptsächlich nutze ich das, um mich ein paar Stunden pro Woche (wieder) mit .NET und C# vertraut zu …"
---

Vor einigen Wochen begann ich in [meinem Twitch-Projekt](https://www.twitch.tv/hacktheplanettv/) mit Live-Coding. Hauptsächlich nutze ich das, um mich ein paar Stunden pro Woche (wieder) mit .NET und C# vertraut zu machen. (Beruflich) aufgehört hatte ich damit, als .NET in Version 3.5 verfügbar war. Tatsächlich war mein allerletztes Projekt eine Migration von 3.5 auf 4.0.

Als Dev bzw. Sr. Dev programmierte ich meist im Pair Programming. Eine großartige Erfahrung. Nicht für jeden. Ich habe es geliebt und viel gelernt. Kam man nicht weiter, half der Partner. Entweder dachte man nach und erklärte, und der andere programmierte, oder umgekehrt. Ein wesentlicher Teil des Geheimnisses ist, dass man am meisten lernt, wenn man erklärt.

<https://twitter.com/proffeynman/status/1051511691488501764>

## Live-Coding

Dasselbe scheint für Live-Coding zu gelten. Live-Coding ist eine Art Horror, wenn man Neues ausprobiert. Und wahrscheinlich ist es für alle anderen sterbenslangweilig, einem beim Nachschlagen von Dokumentation und Beispielen zuzusehen. Man lernt aber ziemlich viel, während man erklärt – oder es zumindest versucht. Wahrscheinlich weil man beim Erklären versucht, selbst zu verstehen.

Also versuchte ich, eine Übung aus einem aktuellen Programmierkurs zu lösen. Ich wollte sehen, womit die Studierenden konfrontiert sind.

### Problem 1: keine Dokumentation des Codes

Teil der Übung war: Versuche zu verstehen, was der Code tut. Mit anderen Worten: Reverse Engineering. In dieser Disziplin ist nicht jeder gut. Andere sind viel besser als ich. Ich brauche viel Ruhe und Zeit, um zu verstehen, was der Autor beim Schreiben des Codes beabsichtigte. Das live zu tun, ist ziemlicher Stress. Denkt daran, dass man gleichzeitig zu reden versucht. Jedenfalls halte ich das für ein sehr schlechtes Beispiel für Studierende. Das sollte ich künftig vermeiden.

### Problem 2: In der Übung ging es darum, wie man etwas tut, nicht was man erreichen will

Darüber hatte ich bei Übungen noch nie nachgedacht. Es ging darum, einen Delegate, ein Interface, einen Indexer und so weiter zu implementieren. Eine Unterklasse zu schreiben und den Basiskonstruktor auf dieselbe Weise zu verwenden. Kein Wort darüber, was damit erreicht werden soll. Ich glaube, ich brauchte zwei Stunden für die halbe Übung. Hätte ich gelernt, wie die Konzepte funktionieren? Hätte ich die neuen Sprachfunktionen verstanden? Auf keinen Fall.

### Problem 3: das Ergebnis

Ich denke wirklich darüber nach, was ich da geschaffen habe. Etwas Code. Kein Mehrwert. Na ja.

## Die Post-Show: Wie es viel besser lief

Danach stand noch etwas auf meiner To-do-Liste. Da wir kürzlich unseren Podcast gestartet haben, möchte ich die Cover der Folgen automatisch erzeugen. Ich lasse Dinge gern von den Roboter-Overlords erledigen.

### Unterschied 1: Wie ich anfing

Ich dachte über die Anforderungen nach:

- muss unter Windows und macOS laufen
- muss von der Kommandozeile aufrufbar sein, um in Skripten verwendet zu werden
- muss Text auf ein vorhandenes Bild setzen
- muss vor 1 Uhr nachts fertig sein

### Unterschied 2: Wie ich vorging

Ich recherchierte (googelte). Ich suchte nach Artikeln zur Bildverarbeitung in .NET und fand einen [Artikel von Scott](https://www.hanselman.com/blog/HowDoYouUseSystemDrawingInNETCore.aspx). Ich sah mir die von ihm genannten Frameworks an und beschloss, die Fähigkeiten von [ImageSharp](https://github.com/SixLabors/ImageSharp) zu testen. Ich studierte die Beispiele und schrieb das Stück Code.

### Unterschied 3: Was anders ist

Ich musste herausfinden, **wie** ich das umsetze, was ich erreichen wollte. Ich lernte mindestens drei bestehende Frameworks kennen. Ich fand heraus, wie man eines davon verwendet. Ich musste herausfinden, wie man die Pakete mit NuGet holt. Ich musste mit etwas Kommandozeilenmagie in Visual-Studio-Projekten herumbasteln. Und ich lernte eine neue Sprachfunktion.

## Fazit

Ich muss mit dem Live-Coding weitermachen, weil ich darin viel besser werden will. Es ist recht anspruchsvoll, besonders wenn man jahrelang keinen Code geschrieben hat. Und es zwingt mich, mich Herausforderungen zu stellen. Wer mich also beim Programmieren scheitern sehen will, ist künftig herzlich im Livestream willkommen.

Wichtiger ist, dass ich überdenken muss, wie wir Programmieren lehren. Ja, man muss Konzepte erklären. Man sollte aber nicht erzwingen, dass sie verwendet werden. Das fühlt sich an, als würde man einen Entwickler in eine Richtung schieben. Mach es mit Delegates und Interfaces und so weiter. Wahrscheinlich gibt es 100 verschiedene Wege zum Ziel. Lasst sie einige davon ausprobieren. Vielleicht finden sie die ideale Lösung – oder auch nicht. Falls es überhaupt eine gibt.
