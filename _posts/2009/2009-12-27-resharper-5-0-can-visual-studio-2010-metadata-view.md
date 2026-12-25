---
title: "ReSharper 5.0 beherrscht die Metadatenansicht von Visual Studio 2010"
date: 2009-12-27 16:35:48
tags: [".net", "tools", "visual studio"]
description: "Ein großer Nachteil von ReSharper 4.5 war, dass ReSharper beim Navigieren zu einer kompilierten Klasse immer den Object Browser von Visual Studio öffnete. Ich persönlich bevorzuge …"
---

Ein großer Nachteil von [ReSharper](http://www.jetbrains.com/resharper/index.html) 4.5 war, dass ReSharper beim Navigieren zu einer kompilierten Klasse immer den Object Browser von Visual Studio öffnete. Ich persönlich bevorzuge jedoch die Metadatenansicht von Visual Studio:<br /> ![Visual Studio Metadata View](/assets/img/blog/2009/12/image_58c5a14c-7111-403e-a615-cb1b8f5c2af5.png)Mit Version 5.0 bringt ReSharper (derzeit [als EAP verfügbar](http://www.jetbrains.net/confluence/display/ReSharper/ReSharper+Early+Access+Program)) eine große Verbesserung: Navigiert man zum ersten Mal zu einer vorkompilierten Klasse, lässt ReSharper einem die Wahl zwischen Object Browser, Metadatenansicht und direkt den Quellen des .NET Framework.

![JetBrains ReSharper 5.0](/assets/img/blog/2009/12/image_64e7be44-9933-40c1-aa65-6b82d1c86683.png)

Falls ihr es euch anders überlegt (oder die gewählten Quellen nicht verfügbar sind), könnt ihr die Reihenfolge für die Code-Navigation in den Optionen festlegen: *ReSharper / Options… / Tools / External sources:*

![ReSharper Options: External sources](/assets/img/blog/2009/12/image_65af2ed1-929b-4125-be8a-28af2e0654f0.png)
