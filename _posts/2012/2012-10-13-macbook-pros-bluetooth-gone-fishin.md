---
title: "Das Bluetooth des MacBook Pro ist angeln gegangen"
date: 2012-10-13 12:21:42
tags: ["troubleshooting", "gadgets", "how-to"]
description: "Heute habe ich buchstäblich Stunden mit dem Versuch verbracht, ein Hardwareproblem an meinem MacBook Pro zu beheben, denn das Bluetooth ist plötzlich angeln gegangen, ohne mir …"
---

Heute habe ich buchstäblich Stunden mit dem Versuch verbracht, ein Hardwareproblem an meinem MacBook Pro zu beheben, denn das Bluetooth ist plötzlich angeln gegangen, ohne mir etwas zu sagen. Dazu muss man wissen, dass ich [Apples Boot Camp](http://www.apple.com/support/bootcamp/) mit Mountain Lion und Windows 7 betreibe, was die Fehlersuche manchmal leichter, manchmal schwerer macht. Als ich das MacBook Pro heute Morgen einschaltete, funktionierte meine Maus, eine **Microsoft Wireless Notebook Presenter Mouse 8000** (tolles Gerät, aber ein viel zu langer Name), nun ja, irgendwie und irgendwie nicht. Linke und rechte Taste sowie Mausbewegungen klappten, Mausrad und mittlere Taste dagegen überhaupt nicht. Ich folgte einigen [einfachen Debugging-Regeln aus David Agans Buch](http://www.amazon.de/gp/product/0814474578/ref=as_li_ss_tl?ie=UTF8&camp=1638&creative=19454&creativeASIN=0814474578&linkCode=as2&tag=aheilde-21) **Debugging The 9 Indispensable Rules for Finding Even the Most Elusive Software and Hardware Problems** zur Fehleranalyse in Systemen.

**Für die Ungeduldigen**

Springt ans Ende dieses Artikels, lernt nichts, verbessert eure analytischen Fähigkeiten kein bisschen, aber seht, wie man das Problem behebt.

**Check The Plug**

Zuerst prüfte ich die Microsoft-IntelliPoint-Software (Läuft sie noch? Neueste Version?), die meldete, es sei keine Microsoft-Maus angeschlossen.

![No Microsoft Mouse Detected](/assets/img/blog/2012/10/nomouse.png)

Als Nächstes sah ich in den Windows-Geräte-Manager, der mir mitteilte, es gebe ein unbekanntes Gerät. Windows wusste es vielleicht nicht, aber ich war mir ziemlich sicher: Das Gerät, von dem Windows heute nichts mehr wissen wollte, war der Bluetooth-Chip des MacBook Pro.

![Unknown Device](/assets/img/blog/2012/10/unknowndevice.png)

In den Geräteeigenschaften fand ich:

> “Windows has stopped this device because it has reported<br /> problems. (Code 43)”

Welche Art von Problemen, werdet ihr wahrscheinlich nie erfahren.

![Unknown Device Properties](/assets/img/blog/2012/10/unknowndeviceproperties.png)

Gräbt man ein wenig, stößt man vermutlich auf den [TechNet-Eintrag zum Error Code 43](http://technet.microsoft.com/en-us/library/cc725873%28v=ws.10%29.aspx), in dem steht:

> “A device driver notified the operating system that the device failed.”

Mit einigen Jahren Erfahrung in diesem Geschäft habe ich natürlich Folgendes versucht:

- ~~gegen den Laptop treten (funktioniert bei der Hardware anderer Leute meistens ganz gut)~~
- mehrfach neu starten
- Gerätetreiber deinstallieren und neu installieren
- die Problembehandlung für Hardware und Geräte von Windows ausführen

**Make it Fail**

Da nichts half, startete ich OS X, um herauszufinden, ob das Gerät auch hier ausfällt, und fand eine ähnliche Situation vor – Bluetooth hatte sich ins Wochenende verabschiedet und meldete:

> “Bluetooth: Not Available”

Das ist also kein Treiberproblem, sondern eindeutig ein Hardwareproblem. Ein Rechner, zwei Betriebssysteme, verschiedene Treiber (nun ja, Module in OS X) und ein ähnlicher Fehler. Samstagmittag und bei einer [nicht gerade befriedigenden Dichte an Apple Stores in Deutschland](http://www.apple.com/retail/storelist/) kann man vor Montag wenig tun. Hardware stirbt, meist im denkbar ungünstigsten Moment, und man kann nichts dagegen tun.

![Bluetooth: Not Available](/assets/img/blog/2012/10/2012-10-13_12-38-17.png)

**Get a Fresh View**

Ich habe die Debugging-Regeln nicht in der vorgegebenen Reihenfolge befolgt, versuche aber immer, die Regel **Get a Fresh View** im Kopf zu behalten. Oft ist man voreingenommen durch Ideen, die man im Kopf hat, durch Beiträge, die man bei der Recherche gelesen hat, oder durch eigene frühere Erfahrungen.

Schließlich erinnerte ich mich daran, was ich im Studium über Power Cycles gelernt hatte, und mir wurde klar, dass **ein Neustart heutzutage kein Hard Reset des Rechners mehr ist**. Es gab Zeiten (ich erinnere mich noch), in denen PCs einen (zumindest von mir häufig benutzten) Reset-Knopf hatten, der einen [Hard Reboot durch Aus- und Einschalten der Stromversorgung](http://en.wikipedia.org/wiki/Hard_reboot#Hard_reboot) auslöste.

Was ist also anders, wenn man den Laptop mehrfach neu startet oder ein anderes Betriebssystem bootet? Richtig, das ist kein Kaltstart, und wahrscheinlich behalten alle Geräte auch nach dem Neustart ihren vorherigen (fehlerhaften) Zustand. **Zieht also das Netzteil ab, schaltet den Rechner aus, wartet ein paar Sekunden und schaltet ihn wieder ein**. Bluetooth läuft wieder, unter Windows wie unter Mac OS.
