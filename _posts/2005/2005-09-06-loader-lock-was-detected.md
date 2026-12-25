---
title: "Loader Lock was detected"
date: 2005-09-06 15:34:25
tags: ["troubleshooting", ".net"]
description: "Während ich einige Demos vorbereitete, um auf der PDC 05 coole Sachen zu zeigen, habe ich das brandneue DirectX SDK Update August 2005 installiert. Leider mag VS 2005 das Update …"
---

Während ich einige Demos vorbereitete, um auf der PDC 05 coole Sachen zu zeigen, habe ich das brandneue [DirectX SDK Update August 2005](http://www.microsoft.com/downloads/search.aspx?displaylang=en&categoryid=2) installiert. Leider mag VS 2005 das Update nicht. Nach dem Start meiner bereits getesteten DirectInput-Anwendungen trat eine Exception auf. A LoaderLock was detected... was zum Teufel?

![LoaderLock was detected](/assets/img/blog/2005/09/loaderlock_mda0.jpg)

Tatsächlich findet sich etwas zu diesem Problem im [Transkript zu den Visual C++ 2005 Library and Runtime Enhancements](http://msdn.microsoft.com/chats/transcripts/vstudio/vstudio_091604.aspx). Auch Tone Engel ist bereits auf das Problem gestoßen und hat [die Lösung in seinem Blog veröffentlicht](http://tonesnotes.org/2005/08/23/loaderlock-warning-2005-beta).

![RegEdit](/assets/img/blog/2005/09/mda01.jpg)

Einfach einen neuen String-Wert mda = "0" unter HKEY_LOCAL_MACINESOFTWAREMicrosoft.NETFramework setzen. Das löst das Problem wohl nicht, aber wenigstens verschwindet die Fehlermeldung.
