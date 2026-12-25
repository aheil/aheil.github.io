---
title: "Schwergewichtige WPF-Commands, Teil I"
date: 2011-08-03 06:35:59
tags: [".net", "best practice", "software engin", "wpf"]
description: "Kürzlich hatte ich ein Gespräch darüber, wie viel Logik ein WPF-Command in .NET bieten darf und wie wenig Implementierung er enthalten sollte. Auslöser war ein unterschiedliches …"
---

Kürzlich hatte ich ein Gespräch darüber, wie viel Logik ein WPF-Command in .NET bieten darf und wie wenig Implementierung er enthalten sollte. Auslöser war ein unterschiedliches Verständnis der Semantik von WPF-Commands. Mir wurde klar, dass es viele Missverständnisse darüber gibt, wie man Commands in WPF implementiert und verwendet. Das erschwert das Verständnis des Programmablaufs und führt langfristig zu schwer wartbarem Code. Daher schien es mir lohnend, WPF-Commands und ihre Verwendung genauer zu untersuchen. Dies ist der erste Artikel einer Reihe über den Einsatz von WPF-Commands, ihre Bedeutung, verschiedene Implementierungen und Best Practices.

Der Zweck von Commands ist im [MSDN-Artikel Commanding Overview](http://msdn.microsoft.com/en-us/library/ms752308.aspx) recht klar beschrieben:

> The first purpose is to separate the semantics and the object that invokes a command from the logic that executes the command.

Mit Commands kann man also Teile der Anwendungslogik für verschiedene Ziele wiederverwenden und diese Logik von der eigentlichen Benutzeroberfläche (UIX) trennen. Egal, ob man die Logik in WPF per [Code-behind](http://msdn.microsoft.com/en-us/library/aa970568.aspx) mit [RoutedCommands](http://msdn.microsoft.com/en-us/library/system.windows.input.routedcommand.aspx) implementiert, dem [MVVM](http://blogs.msdn.com/b/johngossman/archive/2005/10/08/478683.aspx)-Pattern mit [RelayCommands](http://msdn.microsoft.com/en-us/magazine/dd419663.aspx) folgt oder Composite Applications mit [DelegateCommands](http://msdn.microsoft.com/de-de/library/dd458928.aspx) und [CompositeCommands](http://msdn.microsoft.com/de-de/library/dd458928.aspx) baut: Das Konzept hinter Commands bleibt immer dasselbe.

Möglich macht das alles die Schnittstelle [ICommand](http://msdn.microsoft.com/en-us/library/system.windows.input.icommand.aspx) mit ihren beiden Methoden *CanExecute* und *Execute*. Damit kann die Oberfläche fragen, ob eine bestimmte Aktion ausgeführt werden darf, und sie natürlich auch auslösen. Wer danach fragt, heißt *Command Source.* Meldet der Command, dass die Aktion nicht ausgeführt werden kann, deaktiviert sich die Command Source üblicherweise selbst.

![The Idea behind WPF Commands](/assets/img/blog/2011/08/commands01.png)

Welche Logik ausgeführt wird, geht die Command Source nichts an. Der Command bildet den "Tu etwas"-Aufruf der Command Source auf die eigentliche Logik ab und ruft diese in deren Auftrag auf. Folglich sollte die aufzurufende Logik nicht im Command selbst implementiert sein. Ein Command dient einfach als Protokoll zwischen Anwendungslogik und Oberfläche und erlaubt es, beide voneinander zu trennen.

In den folgenden Artikeln konzentriere ich mich auf verschiedene Best Practices zur Implementierung von Commands, bevor wir uns die Möglichkeiten ansehen, sie in gewöhnlichen WPF-Anwendungen und in Composite Applications einzusetzen.
