---
title: "404 bei der ASP.NET MVC 4 Web API beheben"
date: 2012-11-05 12:46:59
tags: ["troubleshooting", ".net", "web"]
description: "Für einen Web Service, der über REST-artige URIs Zugriff auf Daten bietet, entschied ich mich für die ASP.NET MVC 4 Web API. Nach Entwicklung, Test und Deployment stieß ich auf …"
---

Für einen Web Service, der über REST-artige URIs Zugriff auf Daten bietet, entschied ich mich für die [ASP.NET MVC 4 Web API](http://www.asp.net/web-api/overview). Nach Entwicklung, Test und Deployment stieß ich auf meinem Produktionsserver auf einen mysteriösen 404.

![ASP.NET Web API 404](/assets/img/blog/2012/11/webapi404.jpg)

Die Web API begann ursprünglich als [WCF Web API auf CodePlex](http://wcf.codeplex.com/wikipage?title=WCF%20Web%20API%20is%20now%20ASP.NET%20Web%20API) und ist inzwischen vollständig in das neueste .NET Framework integriert:

> “ASP.NET Web API represents the joint efforts of the WCF and ASP.NET teams to create an integrated web API framework. You can get the bits and find articles, tutorials, samples and videos on the new ASP.NET Web API home page. All you have to do is to..”

Die [Tutorials und Beispiele zur ASP.NET Web API](http://www.asp.net/web-api/overview/getting-started-with-aspnet-web-api/tutorial-your-first-web-api) sind insgesamt leicht verständlich, und man findet wahrscheinlich sehr schnell Zugang zu der Technologie. Meine erste Web API lief unter Windows 8, entwickelt mit Visual Studio 2012 und getestet mit dem IIS Express, absolut perfekt. Auf dem Zielserver bekam ich sie dagegen nicht zum Laufen. Das ist ein Windows Server 2008 R2 mit IIS 7.5 und jeder Menge Software, die mit dem [Web Platform Installer](http://www.microsoft.com/web/downloads/platform.aspx) installiert wurde.

Stellt sicher, dass das .NET Framework installiert ist, vielleicht habt ihr vergessen, Version 4.5 auf dem Zielserver zu installieren. Da der IIS bereits eingerichtet ist, muss ASP.NET für das neueste Framework noch einmal registriert werden:

``` text
C:\Windows\Microsoft.NET\Framework\v4.0.30319>aspnet_regiis.exe -i
```

Selbst danach bekam ich noch den 404. Schließlich erhielt ich den Tipp, mir anzusehen, wie das [Routing von URLs ohne Dateiendung in ASP.NET](http://blogs.msdn.com/b/tmarq/archive/2010/04/01/asp-net-4-0-enables-routing-of-extensionless-urls-without-impacting-static-requests.aspx) funktioniert. Seit ich

``` text
<system.webServer>
    <modules runAllManagedModulesForAllRequests="true" />
    ...
</system.webServer>
```

in die *web.config* meiner Web API aufgenommen habe, scheint das Routing zu funktionieren.
