---
title: "Vorschau als PDF-Viewer für LaTeX Workshop in Visual Studio Code unter macOS"
date: 2018-08-31 22:23:00
tags: ["how-to", "latex", "mac", "visual studio code"]
description: "Nachdem ich auf Visual Studio Code als LaTeX-Editor umgestiegen war, installierte ich die Erweiterung LaTeX Workshop, um LaTeX-Dateien in Code vernünftig bearbeiten zu können. …"
---

Nachdem ich auf Visual Studio Code als LaTeX-Editor umgestiegen war, installierte ich die Erweiterung [LaTeX Workshop](https://marketplace.visualstudio.com/items?itemName=James-Yu.latex-workshop), um LaTeX-Dateien in Code vernünftig bearbeiten zu können.

Auch nach einigem Herumbasteln an den Einstellungen konnte ich Vorschau (Preview) unter macOS noch immer nicht verwenden.

Stellt zunächst sicher, dass externe PDF-Viewer in den Benutzereinstellungen aktiviert sind.

``` text
"latex-workshop.view.pdf.viewer": "external"
```

Legt außerdem Preview als externen Viewer fest. Der Trick dabei: Denkt nicht an Preview als Viewer, tatsächlich ist es der Befehl *open*.

Richtet den Viewer einfach so ein, wie ihr Preview in einem Terminal starten würdet.

``` text
open -a preview mybook.pdf
```

In den Benutzereinstellungen ergibt dieser Befehl schließlich den folgenden Abschnitt.

``` text
"latex-workshop.view.pdf.external.command": {
    "command": "open",
    "args": [
        "-a",
        "preview",
        "%PDF%"
    ]
}
```

Mit diesen Einstellungen öffnet sich Preview mit dem erzeugten PDF direkt aus Visual Studio Code heraus.
