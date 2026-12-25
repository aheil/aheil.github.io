---
title: "WPF und die Vista User Experience"
date: 2007-04-27 18:05:36
tags: ["windows"]
description: "Ich arbeite an einer Benutzeroberfläche (UI) für ein Client-Tool unseres aktuellen Projekts. Die letzten beiden Tage waren allerdings ein epischer Kampf mit allerlei …"
---

Ich arbeite an einer Benutzeroberfläche (UI) für ein Client-Tool unseres aktuellen Projekts. Die letzten beiden Tage waren allerdings ein epischer Kampf mit allerlei Kleinigkeiten. Und jede einzelne davon kostet bemerkenswert viel Zeit.

Wer mit WPF anfängt, wird als Entwickler oft viel Zeit mit Skinning verbringen. Das ist eine coole Sache, sollte aber den Designern überlassen werden. Es ist ein gewaltiger Zeitfresser. Am Anfang kommt man riesige Schritte voran, landet am Ende aber bei endlosem Feintuning. Werft zuerst einen Blick in die [Windows Vista User Experience Guidelines](http://msdn2.microsoft.com/en-us/library/aa511258.aspx). Das Beste daran: Man muss nicht alles online lesen, sondern kann die 630 Seiten als [PDF-Dokument](http://download.microsoft.com/download/e/1/9/e191fd8c-bce8-4dba-a9d5-2d4e3f3ec1d3/ux%20guide.pdf) herunterladen. Ihr werdet sehen, dass man Skinning vorsichtig einsetzen sollte. Viel wichtiger sind einige neue Richtlinien, um mit der Vista-Oberfläche im Einklang zu bleiben. Übrigens: Wer die Vista-Icons sucht, sollte einen Blick [hierhin](http://www.istartedsomething.com/20060924/vista-fitted-nearly-finished/) werfen (aber das habt ihr nicht von mir, lasst euch davon also nur für eigene Icons inspirieren).

Und was ist mit den coolen Sachen wie dem neuen Command Link in Vista? Sollte doch ein neues Control sein, oder? Nun, ganz so einfach ist es nicht. [Daniel Moth](http://www.danielmoth.com/Blog/2006/06/vistabridge_12.html) hat herausgefunden, dass man sich die [Vista Bridge Samples](http://msdn2.microsoft.com/en-us/library/ms756482.aspx) aus dem Windows SDK ansehen sollte. Greift unbedingt zum [Windows SDK Update for Vista](http://www.microsoft.com/downloads/details.aspx?familyid=FF6467E6-5BBA-4BF5-B562-9199BE864D29&displaylang=en). Daniel gibt auch einen ersten Eindruck davon, wie man die *TaskDialogs* aus der [VistaBridgeLibrary](http://www.danielmoth.com/Blog/2006/06/vista-taskdialogindirect.html) verwendet.

Nun bekommt ihr garantiert Ärger, wenn ihr keine Manifest-Datei für eure Anwendung mit der folgenden Abhängigkeit erstellt:

``` text
<dependency> 
 <dependentAssembly> 
 <assemblyIdentity type="win32" name="Microsoft.Windows.Common-Controls" version="6.0.0.0" processorArchitecture="x86" publicKeyToken="6595b64144ccf1df" language="*" /> 
 </dependentAssembly> 
</dependency>
```

In meinem Fall musste ich außerdem Assemblies mit Strong Name verwenden, da sie in [VSIP](http://www.microsoft.com/downloads/details.aspx?FamilyID=51A5C65B-C020-4E08-8AC0-3EB9C06996F4&displaylang=en)-Paketen eingesetzt werden. Ihr werdet feststellen, dass die VistaBridgeLibrary Friend Assemblies verwendet. Junfeng gibt eine kurze [Einführung in Friend Assemblies](http://blogs.msdn.com/junfeng/archive/2004/07/23/192268.aspx). Ganz so einfach ist es nicht, da sich in Visual Studio 2005 einiges geändert hat. Adrian hat herausgefunden, [wie es funktioniert](http://geekswithblogs.net/dotnetrodent/archive/2006/10/05/93247.aspx). David beschreibt die [weiteren Schritte](http://davidkean.net/archive/2005/10/06/1183.aspx) und stellt auch ein kleines Tool bereit, mit dem man das Public Key Token einer signierten Assembly erhält, fertig zum Kopieren in die Assembly.cs.
