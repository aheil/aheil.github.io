---
title: "Hochauflösendes Skype"
date: 2008-04-10 12:27:33
tags: ["hacks"]
description: "Besorgt euch eine gute Webcam (ich verwende die Microsoft LifeChat NX-6000), öffnet die Skype-Benutzereinstellungen …"
---

Besorgt euch eine gute Webcam (ich verwende die [Microsoft LifeChat NX-6000](http://www.microsoft.com/hardware/digitalcommunication/ProductDetails.aspx?pid=005&active_tab=systemRequirements)), öffnet die Skype-Benutzereinstellungen

``` text
 C:\Program Files\Users\[YourWindowsProfile]\AppData\Roaming\Skype\[YourSkypeProfile]
```

und darin die *config.xml* und folgt der [Anleitung](http://blog.makezine.com/archive/2007/02/experimental_hi.html?CMP=OTC-0D6B48984890) von Phillip Torrone, die sich auf das Tag *\<Video\>* bezieht. Ich verwende die Skype-Version 3.6.0.248, und die Konfigurationsdatei sieht inzwischen ganz anders aus. Das Hinzufügen der Tags *\<CaptureWidth\>* und *\<CaptureHeight\>* funktioniert aber auch mit dieser Version, da es eigens mit Version 3.6 [eingeführt](https://developer.skype.com/SkypeGarage/SkypeForWindowsExperimental/HighQualityVideoCalls) wurde. Am Ende sollte die Konfigurationsdatei etwa so aussehen.

![Skype High-Res Hack](/assets/img/blog/2008/04/image2.png)

Ich habe Skype neu gestartet, und es sieht so aus, als könne mich die Gegenseite jetzt in 640x480 sehen.
