---
title: "Nächstes Miataru-Update"
date: 2014-07-26 07:53:34
tags: ["miataru", "jolla", "sailfishos"]
description: "Heute Abend haben wir die meisten Probleme des Miataru-Clients für SailfishOS beseitigt. Mit v0.2-14 werden die Standortinformationen des Geräts endlich genutzt, der Standort des …"
---

Heute Abend haben wir die meisten Probleme des Miataru-Clients für SailfishOS beseitigt. Mit v0.2-14 werden die Standortinformationen des Geräts endlich genutzt, der Standort des eigenen Geräts und der anderer Geräte wird korrekt angezeigt, die Karte wird auf den tatsächlichen Standort zentriert, und einige kleinere Probleme sind behoben. Die neueste Version für SailfishOS ist über Warehouse auf [OpenRepos](https://openrepos.net/content/aheil/miataru) verfügbar.

Außerdem haben wir eine Seite mit Debug-Informationen hinzugefügt: aktueller Standort sowie die letzten Requests an den und Responses vom Miataru-Server. So ist vollkommen transparent, welche Informationen Gerät und Server austauschen. Möglich ist das, weil das [Protokoll von Miataru vollständig offen](https://github.com/miataru/miataru-protocol-specification/wiki) ist. Es werden keine Geheimnisse, Fallen oder versteckten Informationen an den Server gesendet.

![Debug Information](/assets/img/blog/2014/07/0.2-8_debug_information.webp)Einige bekannte Probleme solltet ihr kennen. Bedenkt aber bitte, dass es sich noch um eine Alphaversion handelt.

- Mit dem Miataru-Server kommuniziert die App nur auf der Kartenseite, der Standort wird nicht im Hintergrund aktualisiert.
- Die letzten Requests werden auf der Debug-Seite nur angezeigt, wenn vorher die Karte benutzt wurde.
- Die Genauigkeit wird auf der Debug-Seite nicht angezeigt. In den Requests wird sie aber verwendet, wie man dort sehen kann.
- Beim Upgrade von einer früheren Version können einige Einstellungen (Server-URL, Geräte usw.) verloren gehen. Das liegt an einer Umstellung der Einstellungsdatenbank, aber es ist eben eine Alpha. Wir haben einen Prozess eingeführt, um solche inkompatiblen Änderungen künftig (hoffentlich) zu vermeiden.
- Die Markierungen auf der Karte können sich bei gleichen Koordinaten überlappen. Liegen zwei oder mehr Geräte dicht beieinander, sieht es auf der Karte vielleicht so aus, als gäbe es nur eines.

Davon abgesehen sollte die App ab jetzt benutzbar sein. Da die Grundfunktionen nun ordentlich laufen, werden wir sie mit der Zeit um weitere Funktionen und schicke Dinge erweitern.

Bleibt dran...
