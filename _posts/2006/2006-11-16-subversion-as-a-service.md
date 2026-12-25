---
title: "Subversion als Dienst"
date: 2006-11-16 21:06:55
tags: ["windows", "tools"]
description: "Auf der Suche nach svnserve stellte ich fest, dass der Link tot ist. Stattdessen fand ich Hinweise, dass sich Subversion ab Version 1.4.x von Haus aus als Dienst starten lässt. …"
---

Auf der Suche nach [svnserve](/blog/svn-service) stellte ich fest, dass der Link tot ist. Stattdessen fand ich Hinweise, dass sich Subversion ab Version 1.4.x von Haus aus als Dienst starten lässt. Nach dem Ausführen von

``` text
sc create svn.local binpath= ""c:\program files\subversion\bin\svnserve.exe" --service --root c:svn" displayname= "Subversion Repository" depend= Tcpip
```

musste ich nur noch die Einstellungen des Dienstes auf automatischen Start ändern.

![Subversion Repository](/assets/img/blog/2006/11/svnservice2.png)

![Startup Type](/assets/img/blog/2006/11/svn_automatic1.png)

Weitere Informationen zu diesem Thema gibt es [hier](http://svn.collab.net/repos/svn/tags/1.4.0/notes/windows-service.txt).
