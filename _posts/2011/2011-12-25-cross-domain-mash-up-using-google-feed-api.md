---
title: "Domainübergreifendes Mash-up mit der Google Feed API"
date: 2011-12-25 23:38:12
tags: ["web", "google", "javascript"]
description: "Wer Inhalte domainübergreifend per AJAX/JavaScript abrufen möchte, um einen Mash-up-Client zu bauen, stößt darauf, dass Browser solche Aufrufe aus Sicherheitsgründen einschränken …"
---

Wer Inhalte domainübergreifend per AJAX/JavaScript abrufen möchte, um einen Mash-up-Client zu bauen, stößt darauf, dass Browser solche Aufrufe aus Sicherheitsgründen einschränken können.

Wühlt man sich durch die Quellen im Web, findet man verschiedene Ansätze. Gegen eine [serverseitige Verarbeitung der Anfrage](http://jquery-howto.blogspot.com/2009/04/cross-domain-ajax-querying-with-jquery.html) habe ich mich entschieden, weil ich keinen zusätzlichen Aufruf an meinen Server wollte. Auch Ansätze mit jQuery-Plug-ins scheiden derzeit aus, da die jQuery-Plug-ins [momentan nicht verfügbar](http://blog.jquery.com/2011/12/08/what-is-happening-to-the-jquery-plugins-site/) sind.

Auf der Suche nach einer Alternative stieß ich auf die [Google Feed API](http://code.google.com/apis/feed/v1/devguide.html). Im Grunde kann man damit jeden öffentlichen Atom- oder RSS-Feed herunterladen und in seinem JavaScript verwenden.

Hat man seinen [API-Schlüssel](http://code.google.com/apis/loader/signup.html), der an die Domain gebunden ist, von der aus man die API aufrufen will, kann man sofort loslegen. Der Schlüssel gilt für alle Seiten dieser Domain. Um die API zu nutzen, bindet man das Skript im Head des HTML ein und lädt die API mit der Funktion `load()`call and finally hooking up your code as call-back in the `setOnLoadCallback` des [Google Loaders](http://code.google.com/apis/loader/). Die Google Feed API stellt den Feed dann als JSON oder XML bereit, und man kann ihn ohne Cross-Domain-Einschränkungen problemlos im eigenen Code verwenden.
