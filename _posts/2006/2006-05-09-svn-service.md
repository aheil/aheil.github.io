---
title: "SVN-Dienst"
date: 2006-05-09 11:58:24
tags: ["tools", "windows"]
description: "SVNService von Magnus Norddahl funktioniert wunderbar, wenn man Subversion als Win32-Dienst betreiben möchte. Einfach den Dienst installieren mit …"
---

[SVNService](http://dark.clansoft.dk/~mbn/svnservice/) von Magnus Norddahl funktioniert wunderbar, wenn man [Subversion](http://subversion.tigris.org/) als Win32-Dienst betreiben möchte. Einfach den Dienst installieren mit

``` text
svnservice.exe -install -d -r c:\repository 
```

Verwirrend ist, dass der Dienst nicht gestartet und auf manuell gesetzt ist, der SVN-Server aber trotzdem läuft, sogar nach einem Neustart.

![SVNService](/assets/img/blog/2006/05/svnservice.png)
