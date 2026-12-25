---
title: "Die Rolle des Architekten in Scrum"
date: 2012-09-12 10:45:24
tags: ["software engineering", "software architecture", "scrum"]
description: "In den letzten Tagen habe ich viel über die Rolle des Architekten in einem Scrum-Team nachgedacht. Dabei habe ich versucht, keine anderen Meinungen zu lesen, und nur auf meine …"
---

In den letzten Tagen habe ich viel über die Rolle des Architekten in einem Scrum-Team nachgedacht. Dabei habe ich versucht, keine anderen Meinungen zu lesen, und nur auf meine eigenen Erfahrungen der letzten Jahre in agilen Teams zurückgegriffen.

In der Organisation sollte es einen Architekten geben, er sollte aber nicht Teil des Scrum-Teams selbst sein. Bei Scrum geht es um den Entwicklungsprozess in der Organisation oder im Projekt, und als solcher ist er eine **notwendige Randbedingung** für die zu entwickelnde Architektur.

Der Architekt beschäftigt sich mit nicht technischen Themen, den sogenannten **Facts of Life**: Politik, organisatorischen Zwängen, Budgetgrenzen und so weiter. Kein Teammitglied könnte sich in den regulären Entwicklungssprints darum kümmern.

Als Architekt sollte man **Risiken analysieren und managen**, wieder nichts, was ein Teammitglied in einem regulären zwei- oder vierwöchigen Sprint leisten könnte. Die Betrachtung der Risiken beginnt wahrscheinlich lange, bevor das Team zusammengestellt und das Projekt gestartet wird. Als Architekt könnte man sogar darauf hinweisen, dass das Projekt aus verschiedenen Gründen nicht machbar ist.

Ein Architekt muss in **iterativen Zyklen** arbeiten, da sich Randbedingungen ändern, Kunden mit neuen und geänderten Anforderungen kommen und sich Unternehmensziele mit der Zeit verschieben können. All das kann ein Redesign oder eine Weiterentwicklung der Architektur erfordern. Diese Architekturzyklen sind jedoch nicht an die Entwicklungszyklen des Teams gebunden. Sie hängen eher mit dem Geschäft, den Kunden und der Organisation zusammen.

Der Architekt ist ein **technischer Leiter**. Vielleicht zeigt er mit Prototypen oder Tracer Bullets, wie schwierige Teile des Systems angegangen werden können oder sollen. Damit gibt er dem Team eine Grundlage, um die Komplexität der bevorstehenden Implementierung besser zu schätzen. Als Architekt ist es letztlich wichtig, die schwierigsten Probleme zuerst anzugehen, während das Scrum-Team die Aufgaben mit dem höchsten Geschäftswert zuerst angeht.

Als Architekt unterrichtet und coacht man sein Team. In seinem Artikel [Who Needs an Architect?](http://www.in-ag.eu/uploads/media/whoNeedsArchitect.pdf), erschienen in IEEE Software, weist Martin Fowler darauf hin, dass ein guter Architekt **Mentor seines Teams** ist und nicht in seinem Elfenbeinturm sitzt.

**Der Umgang mit Unsicherheit** ist wahrscheinlich einer der am meisten unterschätzten Aspekte im Arbeitsalltag eines Architekten. In dieser Rolle muss ich Entscheidungen unter großer Unsicherheit treffen. Da sich viele Aspekte eines Projekts mit der Zeit ändern, sind frühe Entscheidungen unsicher. Als Architekt muss man jedoch die Konsequenzen dieser Entscheidungen bedenken. Ein wesentlicher Teil der Arbeit besteht darin, Risiken abzuwägen und Pläne für den Fall auszuarbeiten, dass ein Ereignis eintritt, das sich auf das Projekt auswirkt, ob als Bedrohung oder als Chance.

In der Rolle des Entwicklers sollte man dagegen nicht mit Unsicherheit konfrontiert sein. Man hat einen straffen Zeitplan und klare Aufgaben, Technologien und Werkzeuge stehen bereit, und im besten Fall verfügt man über alles nötige Wissen, um die Aufgabe zu erledigen. Sind die Anforderungen nicht klar, kann man sie wahrscheinlich nicht erfüllen.

Genau dieses Problem habe ich in den letzten Jahren mehrfach erlebt. Meist lag es daran, dass es keinen Architekten gab oder dass die Person auf dieser Stelle die Rolle nicht richtig ausfüllte und die meiste Zeit selbst Code schrieb.

Also: **Schreiben Architekten Code?** Das dürfte eines der meistdiskutierten Themen im Software Engineering sein. Ich persönlich habe beides erlebt: Architekten, die ständig (produktiven) Code schreiben, und Architekten, die nie in der Produktentwicklung gearbeitet haben. Als Architekt sollte man wohl gewisse Programmierkenntnisse mitbringen. Sich seine [Street Cred](http://www.urbandictionary.com/define.php?term=street+cred) zu verdienen, bevor man Architekt wird, ist unvermeidlich. Man muss den Code lesen, verstehen und verbessern können. Die eigentliche Arbeit an der Codebasis muss man aber an andere delegieren. Trotzdem muss man seine Programmierkenntnisse wahrscheinlich ständig verbessern. Ein Architekt muss also exzellenten Code schreiben können, sollte aber abgesehen von Prototypen und Tracer Bullets nicht den Code schreiben, der ausgeliefert wird.

Fakt ist: Eine agile Umgebung macht einen Architekten nicht überflüssig. Ebenso wenig macht sie die gesamte Produktplanung und den Entwurfsprozess überflüssig. Der Architekt gehört nicht zum Scrum-Team, da er nicht innerhalb des Scrum-Teams liefert. Seine Position besteht, bevor das Scrum-Team zusammengestellt wird, er gibt die Richtung vor und kann das Team beraten. Er ist jedoch nicht Teil des Sprintplans und somit auch nicht Teil des Scrum-Teams.
