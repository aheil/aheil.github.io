---
title: "Visual Studio für einen DSS-Service einrichten"
date: 2006-09-14 11:49:13
tags: [".net", "visual studio"]
description: "Wer einen neuen DSS-Service für das Microsoft Robotics Studio erstellt, der nicht im MSRS-Verzeichnis liegt, muss einige Kleinigkeiten in Visual Studio 2005 anpassen. Ihr werdet …"
---

Wer einen neuen DSS-Service für das [Microsoft Robotics Studio](http://msdn.microsoft.com/robotics/) erstellt, der nicht im MSRS-Verzeichnis liegt, muss einige Kleinigkeiten in Visual Studio 2005 anpassen. Ihr werdet feststellen, dass *dssnewservice.exe* ein sehr hilfreiches Werkzeug ist, um neue Services zu erstellen. Mit der folgenden Anleitung lassen sich neue Services außerhalb des MSRS-Verzeichnisses in weniger als einer Minute einrichten.

**Voraussetzungen**

Zuerst solltet ihr einige zusätzliche Umgebungsvariablen setzen, um die Entwicklung deutlich komfortabler zu machen. Erweitert die Systemvariable PATH unter *System Properties / Environment Variables / Edit User Variable* zu *%PATH%;C:\Program Files\Microsoft Visual Studio 8\SDKv2.0\Bin;C:\Microsoft Robotics Studio (August 2006)\bin;C:\WINDOWS\Microsoft.Net\Frameworkv2\v.0.50727*

![Edit User Variable](/assets/img/blog/2006/09/roboticspath4.png)

Der erste Pfad ist nicht zwingend nötig, macht das Leben aber einfacher, z. B. wenn man Tools wie *ildasm.exe* von der Kommandozeile aufrufen will. Der zweite ermöglicht den einfachen Zugriff auf *dssnewservic.exe*. Der letzte Pfad ist nötig, damit *dssproxy.exe* später beim Kompilieren Zugriff auf *msbuild.exe* hat.

**Einen neuen DSS-Service erstellen**

Wechselt in den Ordner, in dem ihr den neuen Service erstellen wollt. In *C:\Documents and Settings\aheil\My Documents\Visual Studio 2005\Projects\MySolution* könnt ihr z. B. Folgendes eingeben:

*\> dssnewservice /namespace:My.Namespace.MyProject /service:MyService*

Fügt dieses Projekt nun eurer Visual-Studio-Solution hinzu: Rechtsklick auf die Solution im Solution Explorer und *Add / Existing Project ...* wählen. Navigiert zum eben erstellten Service und wählt *MyService.csproj.*

**Projekteigenschaften in Visual Studio 2005 einrichten**

Jetzt lassen sich die Eigenschaften einfach einrichten. Wählt *Project / MyService Properties ...*, um den Reiter mit den Eigenschaften zu öffnen.

1.  Wählt *Application* und passt Assembly-Namen und Namespace nach Wunsch an. ![Application Settings](/assets/img/blog/2006/09/tab_application3.png)
2.  Wählt *Build* und passt den *Output path* an. MSRS geht davon aus, dass der Service im MSRS-Ordner erstellt wird. Wählt also *C:\Microsoft Robotics Studio (August 2006)\bin\services*, damit Visual Studio die Dateien an den richtigen Ort kopiert. ![Build Settings](/assets/img/blog/2006/09/tab_build4.png)
3.  Passt nun die Build Events an. Da *dssnewservice.exe* davon ausging, dass das Projekt im MSRS-Verzeichnis liegt, zeigt der Pfad zur Schlüsseldatei für die Signierung an die falsche Stelle. Korrigiert entweder den Pfad zur mitgelieferten .snk-Datei oder verwendet den Pfad zu eurer eigenen Schlüsseldatei, um die Proxy-Assembly zu signieren. Andernfalls bricht *dssproxy.exe* beim Kompilieren mit dem Fehlercode -1 ab. Beim Erzeugen der Proxys wird *msbuild.exe* verwendet. Das war übrigens der Grund, zu Beginn den dritten Pfad in die Umgebungsvariablen aufzunehmen. Andernfalls liefert *dssproxy.exe* den Code 3. ![Build Events](/assets/img/blog/2006/09/tab_buildevents2.png)
4.  Ihr werdet feststellen, dass die CRR- und DSS-Referenzen im Projekt nicht verfügbar sind. Statt sie zu entfernen und neu hinzuzufügen, wählt einfach den Reiter *Reference Paths*. Navigiert dort zum Ordner *C:\Microsoft Robotics Studio (August 2006)\bin* und klickt auf *Add Folder*. ![Reference Paths](/assets/img/blog/2006/09/tab_referencepaths3.png)
5.  Signiert zum Schluss eure Assembly. Wählt den Reiter *Signing*, aktiviert *Sign the assembly* und wählt über *\<Browse\>* eine Schlüsseldatei zum Signieren aus. ![Sign the assembly](/assets/img/blog/2006/09/tab_signing2.png)
6.  Drückt F6 und kompiliert die Solution.

**Anmerkungen**

Ich habe diese Schritte mit mehreren Projekten ausprobiert, sie sollten also auch bei euch funktionieren. Wenn ihr auf Probleme stoßt, hinterlasst einen Kommentar. Bitte beachtet, dass ihr dieser Anleitung auf eigene Gefahr folgt. Gebt also nicht mir die Schuld, wenn etwas nicht wie erwartet funktioniert. Dies ist auch kein offizieller Support-Artikel von Microsoft oder der Robotics Group. Ich habe ihn in meiner Freizeit geschrieben, um einige Erfahrungen mit der MSRS-Community zu teilen. Die Schritte beziehen sich außerdem auf das August 2006 CTP des MSRS.
