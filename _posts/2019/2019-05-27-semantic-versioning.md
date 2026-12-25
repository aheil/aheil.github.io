---
title: "Semantische Versionierung"
date: 2019-05-27 19:20:05
tags: ["software engineering", "knowledge base", "web engineering"]
description: "In meinem aktuellen Team (eigentlich in der ganzen Firma) landen wir Tag für Tag in der Abhängigkeitshölle. Viele Teams versionieren überhaupt nicht, und wenn doch, gibt es keine …"
---

In meinem aktuellen Team (eigentlich in der ganzen Firma) landen wir Tag für Tag in der Abhängigkeitshölle. Viele Teams versionieren überhaupt nicht, und wenn doch, gibt es keine klaren Regeln, wie sie es tun sollten.

Die [Spezifikation zu Semantic Versioning](http://Semantic%20Versioning%20specification) bietet eine großartige Einführung, wie und wann man (semantische) Versionierung einsetzt. Auf jeden Fall lesenswert.

> *In the world of software management there exists a dreaded place called “dependency hell.” The bigger your system grows and the more packages you integrate into your software, the more likely you are to find yourself, one day, in this pit of despair.*
>
> In systems with many dependencies, releasing new package versions can quickly become a nightmare. If the dependency specifications are too tight, you are in danger of version lock (the inability to upgrade a package without having to release new versions of every dependent package). If dependencies are specified too loosely, you will inevitably be bitten by version promiscuity (assuming compatibility with more future versions than is reasonable). Dependency hell is where you are when version lock and/or version promiscuity prevent you from easily and safely moving your project forward.

Link: <https://semver.org/>
