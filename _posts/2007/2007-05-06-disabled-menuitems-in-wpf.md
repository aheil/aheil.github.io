---
title: "Deaktivierte MenuItems in WPF"
date: 2007-05-06 22:21:14
tags: [".net"]
description: "Vielleicht ist das ein Bug: Erstellt man ein ContextMenu als Kind eines Canvas, werden die Event Handler CanExecute und Execute nie ausgeführt. Es hat mich fast zwei Stunden …"
---

Vielleicht ist das ein Bug: Erstellt man ein ContextMenu als Kind eines Canvas, werden die Event Handler CanExecute und Execute nie ausgeführt. Es hat mich fast zwei Stunden gekostet, herauszufinden, warum. Im Prinzip sieht mein Command Binding so aus:

``` text
CommandBinding exitCmd = new CommandBinding(DesignerCommands.Exit);
exitCmd.CanExecute += new CanExecuteRoutedEventHandler(exitCmd_CanExecute);
exitCmd.Executed += new ExecutedRoutedEventHandler(exitCmd_Executed);
CommandBindings.Add(exitCmd);
```

Für mich sieht es so aus, als gäbe es ein kleines Problem beim [Command Binding](%5B1%5D%20http://msdn2.microsoft.com/en-us/library/ms741839.aspx), wenn man es auf diese Weise in Controls verwendet, die nie den Fokus bekommen (wie etwa ein Canvas). Denn die Handler werden nie ausgelöst. Ein einfacher Workaround ist ein zusätzliches Command Binding im XAML-Code.

``` text
<ContextMenu.CommandBindings>
 <CommandBindingCommand="e:MyCommands.Exit" CanExecute="exitCmd_CanExecute" Executed="exitCmd_Executed"/>
</ContextMenu.CommandBindings>
```

Ich habe einige Webseiten durchforstet und eine gefunden, auf der das [Problem etwas ausführlicher beschrieben](http://www.wiredprairie.us/journal/2007/04/commandtarget_menuitem_context.html) ist. Dort beschreibt Aaron auch einen zweiten Workaround, der einige Zeilen Code erfordert.
