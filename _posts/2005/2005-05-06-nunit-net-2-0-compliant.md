---
title: "NUnit .NET 2.0 kompatibel"
date: 2005-05-06 13:54:37
tags: [".net", "testing"]
description: "Das aktuelle Iteration Release von NUnit 2.2.2 sollte problemlos mit Assemblies funktionieren, die mit Visual Studio .NET 2005 gebaut wurden. Trotzdem treten nach der Installation …"
---

Das aktuelle Iteration Release von [NUnit 2.2.2](http://www.nunit.org/download.html) sollte problemlos mit Assemblies funktionieren, die mit Visual Studio .NET 2005 gebaut wurden. Trotzdem treten nach der Installation von Visual Studio .NET 2005 Beta 2 einige Probleme auf. Schaut in den Installationsordner von NUnit, üblicherweise *C:\Program Files\NUnit 2.2.2\bin*. Hier muss die Datei *nunit-gui.exe.config* angepasst werden.

``` text
<startup>
  <supportedRuntime version="v2.0.50215" />
  <supportedRuntime version="v1.1.4322" />
  <supportedRuntime version="v1.0.3705" />
  <requiredRuntime version="v1.0.3705" />
</startup>
```

Die Version von .NET 2.0 auf dem System weicht durch die Installation von Visual Studio .NET Beta 2 leicht ab.
