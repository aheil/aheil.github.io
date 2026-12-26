---
title: "EIP-PlantUML endlich mal überarbeitet"
tags: ["plantuml", "eip", "vscode"]
description: "Version 1.1.0 von EIP-PlantUML mit neuen Makros, klareren Bildern und einer Erweiterung für Visual Studio Code" 
---

## tl;dr

EIP-PlantUML habe ich endlich mal überarbeitet: Version 1.1.0 bringt acht neue Makros und klarere Bilder. Dazu gibt es jetzt eine Erweiterung für Visual Studio Code.

## Worum es geht

Mit [EIP-PlantUML](https://github.com/plantuml-stdlib/EIP-PlantUML) lassen sich [Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/) in [PlantUML](https://plantuml.com/) zeichnen, also Message Channels, Router, Splitter und alles, was sonst noch dazugehört. Das Projekt ist Teil der [plantuml-stdlib](https://github.com/plantuml-stdlib) auf GitHub. Da ich das Thema Enterprise Integartion Patterns auch in meiner Advanced Software Architecture Vorlesung genutzt hatte, schiebe ich dieses ToDo schon lange vor mir her.

So sieht zum Beispiel ein Content-Based Router aus:

![Content-Based Router, der Nachrichten auf drei Channels verteilt](/assets/img/2026-12-26-eip-plantuml-router.png){:width="600"}

Und das ist der Code dazu:

```
@startuml
!include https://raw.githubusercontent.com/plantuml-stdlib/EIP-PlantUML/v1.1.0/dist/EIP-PlantUML.puml

HIDE_STEREOTYPES()

Message(incoming, "Incoming")
ContentBasedRouter(router, "Router")
MsgChannel(events, "Events")
MsgChannel(documents, "Documents")
MsgChannel(commands, "Commands")

Send(incoming, router)
Route(router, events, event_message)
Route(router, documents, document_message, "amount > 100")
Route(router, commands, command_message)
@enduml
```

## Die Erweiterung für Visual Studio Code

Die Namen der ganzen Makros muss sich niemand merken. Mit der Erweiterung genügt es, in einer PlantUML-Datei `eip` zu tippen und ein Pattern auszuwählen. Mit der Tab-Taste geht es dann von Feld zu Feld. `eip-start` legt ein leeres Diagramm an, in dem EIP-PlantUML schon eingebunden ist. Auch das wollte ich schon lange einmal erledigen. Gesagt, getan - hier ist die VS Code Erweiterung: [EIP PlantUML Snippets](https://marketplace.visualstudio.com/items?itemName=aheil.eip-plantuml-snippets)

![Die Erweiterung EIP PlantUML Snippets in Visual Studio Code](/assets/img/2026-12-26-eip-plantuml-vscode.png){:width="600"}

Für die Vorschau braucht es zusätzlich eine PlantUML-Erweiterung, zum Beispiel die Erweiterung von [von jebbs](https://marketplace.visualstudio.com/items?itemName=jebbs.plantuml). AUßerdem sollte für das Layouting der Grafiken [GarphViz](https://graphviz.org/) installiert sein. 

Bestehende Aufrufe funktionieren weiterhin. Durch die neuen Bilder sehen vorhandene Diagramme aber teilweise anders aus. Wer das nicht möchte, bindet weiterhin Version 1.0.0 ein:

```
!include https://raw.githubusercontent.com/plantuml-stdlib/EIP-PlantUML/v1.0.0/dist/EIP-PlantUML.puml
```

Wer EIP-PlantUML über `!include <eip/EIP-PlantUML>` aus der Standardbibliothek von PlantUML lädt, bekommt vorerst noch die alte Version, bis die Kopie dort aktualisiert ist.

Alle Änderungen stehen in den [Release Notes](https://github.com/plantuml-stdlib/EIP-PlantUML/releases/tag/v1.1.0). Wie immer gilt: Fehler und Wünsche gerne als [Issue auf GitHub](https://github.com/plantuml-stdlib/EIP-PlantUML/issues).
