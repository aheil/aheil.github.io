---
title: "You Have Created a Service"
date: 2007-12-21 08:18:05
tags: [".net"]
description: "Manchmal arten einfache Dinge in epische Kämpfe aus. Sucht man mit MSN Search und Google nach der lästigen Seite \"You have create a Service\" für im IIS gehostete WCF-Dienste …"
---

Manchmal arten einfache Dinge in epische Kämpfe aus. Sucht man mit MSN Search und Google nach der lästigen Seite "You have create a Service" für im IIS gehostete WCF-Dienste, findet man vor allem Informationen zu Vorabversionen und jede Menge Rauschen. Man kann tatsächlich Tage damit verbringen, relevante Informationen zu finden.

![You have created a service](/assets/img/blog/2007/12/image1.png)

Gestern wurde ich endlich auf die richtige Stelle in der [MSDN-Dokumentation](http://msdn2.microsoft.com/en-us/library/ms788993.aspx) hingewiesen, an der genau diese Information steht:

``` text
<serviceDebug httpHelpPageEnabled="Boolean"
    httpHelpPageUrl="Uri"
    httpsHelpPageEnabled="Boolean"
    httpsHelpPageUrl="Uri"
    includeExceptionDetailInFaults="Boolean" />
```

Mit dem Tag *serviceDebug* sollte man die Seite loswerden können. Leicht zu finden, solange man weiß, dass man nach dem Begriff *HTML help page* suchen muss.
