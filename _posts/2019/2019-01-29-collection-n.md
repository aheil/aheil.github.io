---
title: "Collection #n"
date: 2019-01-29 22:53:59
tags: ["security", "web"]
description: "Nach Collection #1 dauerte es nicht lange, bis weitere Sammlungen geleakter Konto- und Passwortdaten auftauchten. Inzwischen gibt es Collection #2 bis Collection 5. Insgesamt sind …"
---

Nach Collection \#1 dauerte es nicht lange, bis weitere Sammlungen geleakter Konto- und Passwortdaten auftauchten. Inzwischen gibt es Collection \#2 bis Collection 5.

Insgesamt sind mittlerweile mehr als 8.000.000.000 Datensätze geleakt. Ich akzeptiere, dass Systeme irgendwann gehackt werden, und gehe sogar davon aus – denkt daran, es geht nicht um das Ob, sondern um das Wann. Was ich aber nicht verstehen kann, ist, wie Passwörter tatsächlich gespeichert werden.

Als ich vor einigen Jahren ein großes Mehrbenutzersystem entworfen habe, haben wir keine Passwörter im Klartext im System gespeichert. Wir haben das Passwort nicht einmal im Klartext vom Client zum Server übertragen. Ich versuche noch immer, mir vorzustellen, wie jemand überhaupt auf die Idee kommen kann, Passwörter im Klartext zu speichern.

Wenn ihr wissen wollt, ob eines eurer Passwörter geleakt wurde, solltet ihr den [Identity Leak Checker des Hasso-Plattner-Instituts](https://sec.hpi.de/ilc/) nutzen.

![HPI Password Leak Checker](/assets/img/blog/2019/01/hpi.webp)

Ich habe drei Mailadressen überprüft, mit denen ich mich normalerweise bei verschiedenen Diensten anmelde.

![Leaked Passwords \#1](/assets/img/blog/2019/01/pwd1.png)

Da ich mich mit dieser Mailadresse selten bei öffentlichen Diensten anmelde, war das Ergebnis nicht sehr überraschend. Tatsächlich fand ich so ein Konto, das ich löschen kann. Bei meinem zweiten Konto sieht es nicht so gut aus. Die Mailadresse (und wahrscheinlich auch Passwörter) taucht in Collection \#1 und 2 auf.

![Leakd Passwords \#2](/assets/img/blog/2019/01/pwd2.png)

Dasselbe gilt für meine dritte und letzte Adresse, die ich für öffentliche Dienste verwende.

![Leaked Passwords \#3](/assets/img/blog/2019/01/pwd3.png)

Zwar ändere ich meine Passwörter von Zeit zu Zeit, es ist aber trotzdem beunruhigend, dass so viele Passwörter geleakt wurden. Wahrscheinlich werde ich einige Passwörter meiner wichtigsten Konten ändern und Konten löschen, die ich wirklich nicht mehr nutze – oder sogar nie genutzt habe, etwa ein MySpace-Konto, das ich völlig vergessen hatte.

So kann der HPI Identity Leak Checker auch dabei helfen, vergessene Konten zu finden, die man schließen sollte.
