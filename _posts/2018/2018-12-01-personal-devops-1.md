---
title: "Personal DevOps #1"
date: 2018-12-01 23:42:17
tags: ["devops"]
description: "Kürzlich hielt ich einen Vortrag über DevOps und darüber, wie man mit vollständig automatisierten Toolchains Mehrwert schafft. Als ich das danach in meiner täglichen Arbeit …"
---

Kürzlich hielt ich einen Vortrag über DevOps und darüber, wie man mit vollständig automatisierten Toolchains Mehrwert schafft. Als ich das danach in meiner täglichen Arbeit betrachtete, wurde mir klar, dass meine ganz persönlichen Server komplett von Hand verwaltet werden. Jede einzelne Änderung ist eine epische Schlacht. Daher habe ich beschlossen, mir die Hände schmutzig zu machen und eine vollautomatische Toolchain für meinen persönlichen Server aufzubauen.

## Warum!?

Ich möchte die nötigen Werkzeuge, die Automatisierung und die Prozesse kennenlernen. Vielleicht fragt ihr euch, warum man das tun sollte. Ich mache es einfach, um mit der aktuellen technischen Entwicklung Schritt zu halten. Ich treffe viele technische Manager, die von der Technologie, über die sie reden, eigentlich keine Ahnung haben. Ich möchte keiner dieser Manager sein.

Andererseits muss ich auf eine neuere Betriebssystemversion meines Servers umsteigen, will den Server aber nicht noch einmal von Hand einrichten.

Vor etwa einem Jahr musste ich den Server nach einem Konfigurationsfehler komplett neu installieren, und vor drei Monaten habe ich Stunden um Stunden damit verbracht, meine WordPress-Installationen nach einer Infektion von Hand zu bereinigen. Es gibt also auch einen echten Bedarf.

Ich habe beschlossen, über dieses Abenteuer zu bloggen, was besonders interessant ist, da das Blog selbst irgendwann auf den neuen Server umziehen muss. Wie üblich blogge ich als Notiz für mich selbst. Wenn ihr die Artikel hilfreich findet, schreibt mir gern, Empfehlungen und Tipps sind herzlich willkommen.

## Ziele

Ich habe mir einige Ziele überlegt. Letztlich möchte ich eine vollautomatische Deployment-Pipeline für mindestens meinen Hauptserver. Um das zu erreichen, will ich

- auf eine neue Betriebssystemversion meines Servers umsteigen
- Automatisierungsskripte wie Puppet, Chef oder Ansible einsetzen
- alles in Container packen – zumindest Mail- und Webserver müssen unabhängig voneinander deployt werden
- meine WordPress-Instanzen automatisch einrichten und erstellen
- einen Mechanismus schaffen, um .NET Core Web APIs einfach in Containern zu deployen
- einen einzigen Ort schaffen, an dem alle "Daten" liegen
- einen Mechanismus zur Sicherung der Daten schaffen
- Monitoring und Alarmierung einrichten und Änderungen vollautomatisch durch die Toolchain schieben
- alles über Repositorys und eine CI/CD-Pipeline laufen lassen

## tl;dr

Ich werde meinen Server ersetzen und eine vollautomatische CI/CD-Pipeline aufbauen.
