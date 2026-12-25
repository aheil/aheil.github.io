---
title: "Leuchteffekt für SynthWave'84 unter macOS"
date: 2019-09-13 19:56:47
tags: ["hacks", "visual studio code", "modding"]
description: "Bei der heutigen Aufnahme unseres Podcasts erzählte ich, dass ich den Leuchteffekt des Themes SynthWave'84 nicht zum Laufen bekomme. Direkt danach fand ich heraus, wie sich das …"
---

Bei der heutigen Aufnahme [unseres Podcasts](https://podcast.hack-the-planet.tv/) erzählte ich, dass ich den Leuchteffekt des Themes [SynthWave'84](https://marketplace.visualstudio.com/items?itemName=RobbOwen.synthwave-vscode) nicht zum Laufen bekomme. Direkt danach fand ich heraus, wie sich das Problem lösen lässt.

![](/assets/img/blog/2019/09/image-2.png)

Nach der Installation des Plug-ins braucht man zusätzlich die Erweiterung [Custom CSS and JS Loader](https://marketplace.visualstudio.com/items?itemName=be5invis.vscode-custom-css).

Bearbeitet nun die Einstellungen in der Datei `settings.json` von Visual Studio Code und fügt folgende Einträge hinzu:

``` text
"vscode_custom_css.policy": true,
"vscode_custom_css.imports": [
 "file:///Users/andreas/.vscode/extensions/robbowen.synthwave-vscode-0.0.7/synthwave84.css" 
],
```

Den Benutzernamen oben müsst ihr natürlich durch euren ersetzen. Die Datei `settings.json` sollte nun etwa so aussehen:

![](/assets/img/blog/2019/09/image-3.png)

Schließlich müsst ihr sicherstellen, dass Visual Studio die Änderungen anwenden darf:

``` text
>sudo chown -R $(whoami) "/Applications/Visual Studio Code.app/Contents/MacOS/Electron"
```

Das ist übrigens der Schritt, den ich bei meinen früheren Versuchen vergessen hatte.

Startet jetzt Visual Studio Code neu, drückt *Command+Shift+P* und gebt `Enable Custom CSS and JS` ein.

Sobald Visual Studio Code neu geladen ist, sollte der Leuchteffekt des Themes wunderbar funktionieren.

Erscheint eine Meldung über eine beschädigte Code-Installation, könnt ihr sie einfach wegklicken.

![](/assets/img/blog/2019/09/image-1.png)

Einige der Schritte müsst ihr möglicherweise wiederholen, wenn Visual Studio Code auf eine neue Version aktualisiert wurde.

Theme: <https://marketplace.visualstudio.com/items?itemName=RobbOwen.synthwave-vscode>

Custom CSS Loader: <https://marketplace.visualstudio.com/items?itemName=be5invis.vscode-custom-css>
