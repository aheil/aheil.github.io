---
title: "Master Pages und XHTML"
date: 2010-09-23 18:14:14
tags: ["troubleshooting", ".net", "visual studio", "web"]
description: "Heute sind wir auf ein wirklich interessantes Problem mit Visual Studio 2010, ASP.NET und Master Pages gestoßen. Visual Studio verweigerte die Design-Ansicht für alle Seiten der …"
---

Heute sind wir auf ein wirklich interessantes Problem mit Visual Studio 2010, ASP.NET und Master Pages gestoßen. Visual Studio verweigerte die Design-Ansicht für alle Seiten der Solution mit Ausnahme der Master Page.

> The page has one or more \<asp:Content\> controls that do not correspond with \<asp:ContentPlaceHolder\> controls in the Master Page.

Zweifellos würdet ihr erst einmal alle Seiten prüfen. Nachdem ihr festgestellt habt, dass alle Seiten korrekt und die Tags *ID* und *ConteptPlaceHolderID* richtig gesetzt sind, besteht das Problem womöglich immer noch.

![Master Page Error](/assets/img/blog/2010/09/snaghtmlaa75d53.webp)

Prüft in diesem Fall den HTML-Quellcode der Master Page, insbesondere alle HTML-Tags mit selbstschließender Syntax. Laut Abschnitt [C.3](http://www.w3.org/TR/xhtml1/#guidelines) der W3C-Empfehlung für XHTML gibt es einige Tags, die nicht selbstschließend verwendet werden sollten.

> Given an empty instance of an element whose content model is not EMPTY (for example, an empty title or paragraph) do not use the minimized form (e.g. use \<p\> \</p\> and not \<p /\>).

Geht den Quellcode also noch einmal auf XHTML-Tags in minimierter Form durch.

``` text
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
<head runat="server">
    <title />
    <link href="~/Styles/Site.css" rel="stylesheet" type="text/css" />
    <asp:ContentPlaceHolder ID="HeadContent" runat="server">
    </asp:ContentPlaceHolder>
</head>
...
```

Ändert im obigen Beispiel das title-Tag in

``` text
<title></title>
```

und das Problem ist behoben. Noch besser wäre es natürlich, der Seite einen Titel zu geben.

Während die meisten Browser hier recht nachsichtig sind, stellt der Designer von Visual Studio die Arbeit ein. Leider ist die angezeigte Fehlermeldung irreführend, und man verschwendet womöglich Zeit damit, Master Pages und ASP.NET-Controls zu prüfen, die offensichtlich korrekt sind. Ob das nun ein Bug ist oder ob der Designer sich gemäß der W3C-Empfehlung richtig verhält und nur bei diesen Tags scheitert: Eine irreführende Fehlermeldung hilft Entwicklern jedenfalls nicht weiter.
