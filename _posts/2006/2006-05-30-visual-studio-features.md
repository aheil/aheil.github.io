---
title: "Visual-Studio-Funktionen"
date: 2006-05-30 13:43:08
tags: [".net", "visual studio"]
description: "Bei der Arbeit mit Web Services in einem meiner Projekte bekam ich einige Compilerfehler: Der Typ bestimmter Namespaces konnte nicht gefunden werden. Ich prüfte die Zeile, und es …"
---

Bei der Arbeit mit Web Services in einem meiner Projekte bekam ich einige Compilerfehler: Der Typ bestimmter Namespaces konnte nicht gefunden werden. Ich prüfte die Zeile, und es sah so aus, als würde der Namespace (eine Web-Referenz) nicht gefunden. Im Solution Explorer sah aber alles gut aus. Klickt man auf den vermeintlich falschen Namespace-Bezeichner, erscheint ein Smart Tag, mit dem man den Namespace zu seinem vollständigen Bezeichner erweitern kann. Und dort sieht man dann, warum der Compiler einen Fehler findet.

![Reference Prefix](/assets/img/blog/2006/05/prefix.png)

Coole Funktion, wenn man weiß, dass es sie gibt.
