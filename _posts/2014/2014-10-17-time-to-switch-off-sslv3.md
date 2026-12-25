---
title: "Zeit, SSLv3 abzuschalten"
date: 2014-10-17 13:59:58
tags: ["hack-the-planet", "how-to", "security"]
description: "Wahrscheinlich habt ihr von der Sicherheitslücke in SSL 3.0 namens Poodle gehört. Falls nicht, oder falls doch und ihr noch nichts unternommen habt, ist es definitiv Zeit, SSL 3.0 …"
---

Wahrscheinlich habt ihr von der [Sicherheitslücke in SSL 3.0](http://it.slashdot.org/story/14/10/15/000239/google-finds-vulnerability-in-ssl-30-web-encryption) namens Poodle gehört. Falls nicht, oder falls doch und ihr noch nichts unternommen habt, ist es definitiv Zeit, SSL 3.0 abzuschalten.

Ich bin einfach meine Browser durchgegangen und habe es abgeschaltet, da es heutzutage nicht mehr verwendet werden sollte. Ob euer Browser verwundbar ist, zeigt der [Poodle Test](https://www.poodletest.com/). Sieht es bei euch so aus wie unten, folgt den Anweisungen, damit es anders aussieht.

**![Poodle Test](/assets/img/blog/2014/10/poodle_test.webp)Firefox**

In Firefox gebt ihr einfach

``` text
about:config
```

in die Adresszeile ein. In den Konfigurationseinstellungen müsst ihr nun den Wert für *security.tls.version.min* auf 1 setzen.

![Firefox TLS 1](/assets/img/blog/2014/10/firefox_tls_1.png)Danach sollte man sicher sein, wurde mir gesagt. Mit Firefox ESR 31.1.1 zeigt der Poodle Test oben jedoch weiterhin eine Verwundbarkeit an.

Mit Version 32.0.3 unter Mac OS X funktioniert das Setzen der minimalen TLS-Version dagegen wunderbar.

![Poodle Test](/assets/img/blog/2014/10/poodletest.webp)**Internet Explorer**

Für den IE solltet ihr euch das [Microsoft Security Advisory 3009008](https://technet.microsoft.com/en-us/library/security/3009008.aspx) ansehen, das einen Workaround zum Abschalten von SSL 3.0 beschreibt.

Geht unter *Tools* / *Internet Options* / *Advanced* zur Kategorie Security, deaktiviert *Use SSL 3.0* und aktiviert *Use TLS 1.0, Use TLS 1.1* und *Use TLS 1.2.*

![IE TLS Settings](/assets/img/blog/2014/10/ie_ssl3.png)Auch das sollte euch zumindest ein Gefühl von Sicherheit geben.
