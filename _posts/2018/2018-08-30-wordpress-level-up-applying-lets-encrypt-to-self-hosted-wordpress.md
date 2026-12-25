---
title: "WordPress Level Up: Let's Encrypt für selbst gehostetes WordPress"
date: 2018-08-30 19:30:32
tags: ["security", "ssl", "wordpress"]
description: "Endlich habe ich ein paar Minuten gefunden, um meine Website mit SSL-Verschlüsselung auszustatten. Das Problem dabei: Viele Hoster verlangen ein Vermögen für Zertifikate. Let's …"
---

Endlich habe ich ein paar Minuten gefunden, um meine Website mit SSL-Verschlüsselung auszustatten. Das Problem dabei: Viele Hoster verlangen ein Vermögen für Zertifikate.

## Let's Encrypt einsetzen

[Let's Encrypt](https://letsencrypt.org/) ist eine kostenlose Alternative und stellt Zertifikate aus, die von den meisten Browsern akzeptiert werden.

Ein Zertifikat manuell zu installieren, kann eine echte Qual sein. Let's Encrypt nutzt dafür [Certbot](https://certbot.eff.org/), der das für euch übernimmt. Ist er installiert, wählt man die zu schützenden Seiten aus und lässt Certbot seine Arbeit machen. Wie das genau funktioniert, erklärt eine [knappe Beschreibung auf der Seite von Let's Encrypt](https://letsencrypt.org/how-it-works/).

Ehrlich gesagt macht dieses Vorgehen den Einsatz von SSL-Zertifikaten für jeden absolut einfach, solange man Shell-Zugriff auf seinen Server hat. Nachdem man die Pakete heruntergeladen hat, die es für eine Vielzahl von Betriebssystemen und Webservern gibt, kümmert sich Certbot sogar um die Konfiguration. Außerdem lassen sich die Seiten so konfigurieren, dass alle HTTP-Requests automatisch auf HTTPS umgeleitet werden.

Danach war die Seite bereits über HTTPS erreichbar. Leider meinte Chrome, die Verbindung sei noch immer nicht sicher.

![Chrome - Not Secure Icon](/assets/img/blog/2018/08/chrome_not_secure.png)

Die angebotene Hilfe half auch nicht viel weiter.<br /> ![](/assets/img/blog/2018/08/not_secure.png)

Weitere Nachforschungen ergaben schließlich, dass alle Bilder in Beiträgen kein HTTPS verwendeten, selbst nachdem die Basis-URL der Seite in den WordPress-Einstellungen geändert worden war.

Die Links werden nicht zur Laufzeit erzeugt, sondern stehen tatsächlich im Text. In der Datenbank. Zumindest für interne Ressourcen (also Bilder vom eigenen Server) hätte ich relative Links oder Ähnliches erwartet. Ehrlich gesagt habe ich mir die Interna von WordPress nie so genau angesehen.

## Die Datenbank ändern

Um das schnell zu ändern, entschied ich mich, alle nicht sicheren URLs in der Datenbank anzupassen. Da beim Wechsel des Protokolls von HTTP zu HTTPS die Basis-URLs geändert werden, genau wie beim Wechsel der Domain, kann man dafür vorhandene Tools verwenden.

Sehr nützlich, um alle SQL-Abfragen zum Ändern der Datenbankinhalte zu erstellen, fand ich den [Query Generator von Misha Rudrastyh](https://rudrastyh.com/tools/sql-queries-generator).

> When moving WordPress websites from one domain to another, this tool is a great time saver. Just generate the queries and [run them](https://rudrastyh.com/wp-content/uploads/2015/03/sql-queries-phpmyadmin-example.png) in MySQL.

In meinem Fall ergaben sich die folgenden sechs Anweisungen.

``` text
UPDATE wp_options SET option_value = REPLACE(option_value, 'http://www.aheil.de', 'https://www.hack-the-planet.net') WHERE option_name = 'home' OR option_name = 'siteurl';
UPDATE wp_posts SET post_content = REPLACE (post_content, 'http://www.aheil.de', 'https://www.hack-the-planet.net');
UPDATE wp_postmeta SET meta_value = REPLACE (meta_value, 'http://www.aheil.de','https://www.hack-the-planet.net');
UPDATE wp_comments SET comment_content = REPLACE (comment_content, 'http://www.aheil.de', 'https://www.hack-the-planet.net');
UPDATE wp_comments SET comment_author_url = REPLACE (comment_author_url, 'http://www.aheil.de','https://www.hack-the-planet.net');
UPDATE wp_posts SET guid = REPLACE (guid, 'http://www.aheil.de', 'https://www.hack-the-planet.net') WHERE post_type = 'attachment';
```

Danach war schon der nächste Request ein gültiger und sicherer HTTPS-Request.

![](/assets/img/blog/2018/08/secure.png)

Warnung: Macht ein Backup (mit mysqldump), bevor ihr eure WordPress-Datenbank ändert, falls ihr sie aus irgendeinem Grund zerschießt.

## tl;dr

Mit Zertifikaten von Let's Encrypt und Certbot könnt ihr eure Website automatisiert absichern. Dabei stieß ich auf Probleme mit WordPress, da alle URLs als Klartext in der Datenbank gespeichert sind. Mit den generierten Skripten aus dem Query Generator von Misha Rudrastyh lassen sich die WordPress-Inhalte aber recht einfach von HTTP auf HTTPS umstellen.
