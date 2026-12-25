---
title: "Exim4 erledigt den Job"
date: 2014-12-26 11:03:25
tags: ["linux", "exim", "knowledge base"]
description: "In meinem aktuellen Projekt ziehe ich meinen Heimserver von einem PC-Tower mit Windows Server 2003 auf einen energie- und platzsparenderen Mac mini um. Dafür muss ich eine ganze …"
---

In meinem aktuellen Projekt ziehe ich meinen Heimserver von einem PC-Tower mit Windows Server 2003 auf einen energie- und platzsparenderen Mac mini um. Dafür muss ich eine ganze Reihe von Tools und Skripten von Windows auf Ubuntu migrieren.

[hMailServer](https://www.hmailserver.com/) hat mir in meinem lokalen Netzwerk jahrelang gute Dienste geleistet. Er war einfach zu installieren, zu pflegen und zu betreiben. Für den neuen Server suchte ich nun aber eine schlankere Lösung.

Der Bedarf lässt sich recht einfach zusammenfassen:

- beliebige Geräte und Dienste im lokalen Netzwerk müssen Mails per SMTP an den Server übergeben können
- auch lokale Dienste auf dem Server müssen Mails verschicken können
- der Server muss die Mails an meinen eigentlichen Server weiterleiten
- eine ganz einfache Authentifizierung ist Pflicht
- das Ganze muss auf meinem alten Mac mini mit 1,66 GHz laufen

Alles in allem ist es so einfach wie im folgenden Diagramm:

![Exim4 Setup](/assets/img/blog/2014/12/image-e1419581038204.png)Nachdem ich mich durch Sendmail, Postfix und so weiter gewühlt hatte, landete ich bei Exim4 als perfekter Lösung für meine Zwecke.

Nach der Installation mit

``` text
sudo apt-get install exim4
```

muss man im Grunde nur noch schnell die Einrichtung durchlaufen.

``` text
sudo dpkg-reconfigure exim4-config
```

Man wird gewissermaßen hindurchgeführt, und mit etwas Netzwerkerfahrung ist das recht einfach. Es gibt allerdings einige Fallstricke, die ziemlich lästig sind, wenn man wenig Erfahrung mit Exim hat.

# Netzwerkschnittstellen

Tragt die IP-Adressen aller Netzwerkschnittstellen ein, auf denen ihr eingehende Mails annehmen wollt, wie unten zu sehen.

![Ecim4 Mail Server configuration](/assets/img/blog/2014/12/exim4_mail_server_configuration.png)Gebt aber nur IP-Adressen von Netzwerkschnittstellen an, die tatsächlich mit dem Netzwerk verbunden sind. Sonst startet der Daemon womöglich nicht.

``` text
014-12-25 10:23:46 socket bind() to port 25 for address 192.168.0.205 failed: Cannot assign requested address: daemon abandoned
```

Sind die Netzwerkschnittstellen korrekt eingerichtet, sollte der Daemon auf den angegebenen Schnittstellen lauschen:

``` text
2014-12-25 10:31:06 exim 4.82 daemon started: pid=16276, -q30m, listening for SMTP on [127.0.0.1]:25 [::1]:25 [192.168.0.206]:25
```

# Die Logs beobachten

Wenn ihr bei der Einrichtung herausfinden wollt, was bei der Verbindung von einem Client schiefgeht, z. B. anhand der obigen Protokollinformationen, hilft es, das Log mit tail zu verfolgen:

``` text
sudo tail -f /var/log/exim4/mainlog
```

# Der Paniclog-Fail

Wer an der Konfiguration herumbastelt, bekommt beim Start des Daemons gelegentlich folgende Meldung.

``` text
ALERT: exim paniclog /var/log/exim4/paniclog has non-zero size, mail system possibly broken
```

Schaut in die Datei und löscht sie einfach, nachdem ihr die Ursache für den Logeintrag behoben habt.

``` text
sudo rm /var/log/exim4/paniclog
```

# Der Authentifizierungstest

Läuft der Server, will man ihn vielleicht überprüfen. Recht bequem geht das per Telnet, indem man eine Verbindung zu einer der zuvor angegebenen IP-Adressen des Exim-Servers öffnet.

``` text
macbook:~ andreas$ telnet 192.168.0.206 25
 Trying 192.168.0.206...
 Connected to 192.168.0.206.
 Escape character is '^]'.
 220 macmini ESMTP Exim 4.82 Ubuntu Thu, 25 Dec 2014 11:47:43 +0100
 ehlo 192.168.0.203
 250-macmini Hello macbook [192.168.0.80]
 250-SIZE 52428800
 250-8BITMIME
 250-PIPELINING
 250 HELP
```

Dem SMTP-Protokoll folgend, kann man den Server so befragen:

``` text
ehlo <someIdentifier>
```

Das Verb *ehlo* liefert einige maschinenlesbare Informationen über die Fähigkeiten des Servers.

Statt Telnet kann man auch Exim selbst starten:

``` text
exim -bh 192.168.0.203
```

Damit startet Exim mit einer Testsitzung.

``` text
*** SMTP testing session as if from host 192.168.0.203
**** but without any ident (RFC 1413) callback.
**** This is not for real!

>>> host in hosts_connection_nolog? no (option unset)
>>> host in host_lookup? yes (matched "*")
>>> looking up host name for 192.168.0.203
>>> IP address lookup yielded localhost
>>> gethostbyname2 looked up these IP addresses:
>>>   name=localhost address=127.0.0.1
>>> checking addresses for localhost
>>>   127.0.0.1
>>> no IP address for localhost matched 192.168.0.203
>>> 192.168.0.203 does not match any IP address for localhost
>>> host in host_reject_connection? no (option unset)
>>> host in sender_unqualified_hosts? no (option unset)
>>> host in recipient_unqualified_hosts? no (option unset)
>>> host in helo_verify_hosts? no (option unset)
>>> host in helo_try_verify_hosts? no (option unset)
>>> host in helo_accept_junk_hosts? no (option unset)
220 macmini ESMTP Exim 4.82 Ubuntu Fri, 26 Dec 2014 11:39:25 +0100
```

Fragt den Server wieder mit *ehlo.*

``` text
>>> 192.168.0.203 in helo_lookup_domains? no (end of list)
>>> host in pipelining_advertise_hosts? yes (matched "*")
>>> host in auth_advertise_hosts? yes (matched "*")
>>> host in tls_advertise_hosts? no (option unset)
250-macmini Hello 192.168.0.203 [192.168.0.203]
250-SIZE 52428800
250-8BITMIME
250-PIPELINING
250 HELP
```

Aufgefallen ist mir das, weil eines meiner Geräte keine Statusmail senden konnte.

``` text
Dec 25 13:32:07 SMTP[2007]: smtp error (auth failed): 250 HELP^M
Dec 25 13:32:07 SMTP[2007]: SMTP authentication failed
```

# Die fehlende Ankündigung von Plain Auth

So weit funktioniert alles wunderbar. Für die meisten meiner Clients wollte ich allerdings eine Plain-Authentifizierung. Das herauszufinden, hat mich einen halben Tag gekostet und fast in den Wahnsinn getrieben, während ich mich durch Tonnen von Exim-Dokumentation wühlte.

Aktiviert zunächst die Plain-Authentifizierung des Servers, indem ihr die Konfiguration ändert:

``` text
sudo vim /etc/exim4/conf.d/auth/30_exim4-config.examples
```

Hier müsst ihr die Kommentarzeichen im folgenden Abschnitt entfernen:

``` text
lain_server:
  driver = plaintext
  public_name = PLAIN
  server_condition = "${if crypteq{$auth3}{${extract{1}{:}{${lookup{$auth2}lsearch{CONFDIR/passwd}{$value}{*:*}}}}}{1}{0}}"
   server_set_id = $auth2
  server_prompts = :
  .ifndef AUTH_SERVER_ALLOW_NOTLS_PASSWORDS
  server_advertise_condition = ${if eq{$tls_in_cipher}{}{}{*}}
  .endif
```

Aktualisiert schließlich die Konfiguration

``` text
sudo update-exim4.conf
```

und startet Exim neu:

``` text
sudo service exim4 restart
```

Führt ihr nun die obigen Tests durch, fehlt die Ankündigung der Authentifizierung noch immer.

Legt danach die Datei *exim4.conf.localmacros* an (oder bearbeitet sie, falls sie schon existiert).

``` text
sudo touch /etc/exim4/exim4.conf.localmacros.
sudo vim /etc/exim4/exim4.conf.localmacro
```

Fügt die folgende Zeile hinzu und startet den Daemon noch einmal neu.

``` text
AUTH_SERVER_ALLOW_NOTLS_PASSWORDS = true
```

Wiederholt ihr nun die Tests, seht ihr, dass der Server die Authentifizierung ankündigt.

``` text
ehlo test
 >>> host in smtp_accept_max_nonmail_hosts? yes (matched "*")
 >>> test in helo_lookup_domains? no (end of list)
 >>> host in pipelining_advertise_hosts? yes (matched "*")
 >>> host in auth_advertise_hosts? yes (matched "*")
 >>> host in tls_advertise_hosts? no (option unset)
 250-macmini Hello test [192.168.0.203]
 250-SIZE 52428800
 250-8BITMIME
 250-PIPELINING
 250-AUTH PLAIN LOGIN
 250 HELP
```

Als das endlich klappte, konnten die Geräte über mein Exim-Relay senden.

# ![Test Mail from IC 3115W Camera](/assets/img/blog/2014/12/aheil_ic_3115w_testmail.png)Umgang mit Nicht-Systembenutzern

Für Nicht-Systembenutzer kann man einfach Exim-Benutzer anlegen:

``` text
sudo /usr/share/doc/exim4-base/examples/exim-adduser
```

Bei Plain-Authentifizierung ist das recht einfach. Bedenkt, dass Benutzer und Passwörter im Klartext in der Datei */etc/exim4/passwd* gespeichert werden.

# Failed to find Host

Findet ihr Logeinträge wie

``` text
2014-12-25 12:12:31 refused relay (host) to ...; from &...; H=(...) [192.168.0.203] (failed to find host name from IP address)
```

müsst ihr in */etc/hosts* Hostnamen für die entsprechenden IP-Adressen eintragen.
