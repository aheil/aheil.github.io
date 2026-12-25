---
title: "Was tun bei „Undelivered Mail Returned to Sender“ von GMAIL?"
date: 2018-05-11 18:56:30
tags: ["linux", "dkim", "dmarc", "spf", "ubuntu"]
description: "Wer seinen eigenen Mailserver betreibt, ist womöglich ziemlich frustriert, weil die Google-Relays seine Mails ablehnen. Vielleicht werden eure Mails von den Google-Servern mit …"
---

Wer seinen eigenen Mailserver betreibt, ist womöglich ziemlich frustriert, weil die Google-Relays seine Mails ablehnen.

Vielleicht werden eure Mails von den Google-Servern mit folgender Meldung abgewiesen:

> Our system has detected that this  message does not meet IPv6 sending guidelines regarding PTR records and authentication. Please review  https://support.google.com/mail/?p=IPv6AuthError for more information.

Fängt man an zu lesen, steigt der Frust womöglich noch, weil viele der Anforderungen, um Mails bei einem Google-Server zuzustellen, schwer zu erfüllen sind. Gräbt man sich in die verschiedenen Themen ein, ist man am Ende noch frustrierter, weil man mehr Fragen hat als vorher.

Letztlich muss man nur einige Dinge einrichten, damit die eigenen Mails vollständig konform sind und auch Googles Server sie akzeptieren. Außerdem bekommt man so hochwertige Mails – zumindest technisch, der Inhalt liegt ganz bei euch.

Ich betreibe [Dovecot](https://www.dovecot.org/), [Postfix](http://www.postfix.org/) und [SpamAssassin](https://spamassassin.apache.org/) auf einem Ubuntu-Server. Der Artikel behandelt das Thema daher an diesen Beispielen, sollte sich aber auf fast jedes andere System übertragen lassen, solange man Technik X durch Technik Y ersetzt.

# Die eigene Mail testen

Zuerst stellt sich die Frage, wie man überhaupt von den Problemen seiner Mails erfährt. Zur Bewertung der Mails erwies sich <http://www.mail-tester.com> für mich als perfekte Plattform. Da man nur drei Mails am Tag kostenlos prüfen kann, muss man ein paar Euro investieren, wenn man es eilig hat, oder die Tests dauern eben einige Tage.

Wie funktioniert das? Man bekommt eine eindeutige Mailadresse, an die man seine Mail schickt. Ist sie angekommen, werden alle Mängel angezeigt und erklärt (was definitiv ein riesiger Mehrwert ist).

![10/10 Score at mail-test.com](/assets/img/blog/2018/05/aheil_testresult_mail-test.png)

Ob ihr es glaubt oder nicht: Eine Wertung von 10/10 hatte ich vorher garantiert nicht.

# SPF-Eintrag

Stellt zunächst sicher, dass euer DNS einen SPF-Eintrag enthält. Ohne viel Vorwissen versuchte ich, anhand von [Googles Hilfeseite zu SPF-Einträgen](https://support.google.com/a/answer/33786) selbst einen zu erstellen. Das hat überhaupt nicht gut geklappt.

Schließlich landete ich bei folgendem SPF-Eintrag für mein DNS:

``` text
v=spf1 mx ip4:92.51.166.153 -all
```

- *a* zeigt lediglich an, dass es Skripte geben kann, die Mails versenden
- *ip4:92.51.166.153* bezeichnet den Mailserver, um den es in dem Eintrag geht
- *-all* bedeutet, dass es nur diesen Mailserver gibt, während *mx* angibt, dass nur die MXs der Domain Mails für sie senden dürfen und alle anderen nicht.

Ich brauchte eine Weile, um anhand der [Syntax für SPF-Einträge](http://www.openspf.org/SPF_Record_Syntax) den richtigen (oder zumindest einen funktionierenden) Eintrag zu finden. Warum macht man das? Die [Idee hinter SPF](http://www.openspf.org/Introduction) ist einfach: Hat man seine Richtlinie veröffentlicht, kann der empfangende Server prüfen, ob die Mail ihr entspricht. In meinem Fall sind von Skripten gesendete Mails in Ordnung, solange sie von meinem Server kommen. Sendet jemand eine Mail vom Server 154.354.32.2, stammt sie wahrscheinlich nicht von mir, da sie nicht meiner Richtlinie entspricht. Googles Server führen diese Prüfungen durch, und das ist einer der Gründe, warum sie eure Mails ablehnen.

So sieht der SPF-Eintrag in meinem DNS schließlich aus:

![](/assets/img/blog/2018/04/spf.png)

# DKIM - DomainKeys Identified Mail

Als Nächstes nahm ich mir DKIM vor. Wer bei [dkim.org](http://www.dkim.org/) zu lesen beginnt, liest am Ende wieder mehrere RFCs der IETF und hat viele Fragen. RFCs zu lesen ist immer gut und wird von mir sehr empfohlen, hat mein Problem aber nicht gelöst.

Das Gute an Ubuntu ist, dass es ein Paket namens [OpenDKIM](http://opendkim.org/) gibt, das sich so installieren lässt:

``` text
sudo apt-get install opendkim opendkim-tools
```

Bei der Konfiguration von OpenDKIM und Postfix war ich ziemlich verloren, bis ich die [Seite zu Postfix/DKIM in der Ubuntu-Dokumentation](https://help.ubuntu.com/community/Postfix/DKIM) fand.

Zuerst muss man die Domain in */etc/opendkim.conf* eintragen. Ersetzt dabei meine Domain *aheil.de* durch eure eigene.

``` text
Domain    aheil.de
KeyFile   /etc/postfix/dkim.key 
Selector   dkim
```

Nun musste ich die Schlüsseldatei erzeugen.

``` text
opendkim-genkey -t -s dkim -d aheil.de
```

Seid ihr genauso vorgegangen wie ich, liegt die Datei wahrscheinlich im falschen Verzeichnis. Verschiebt sie also an den oben angegebenen Ort.

``` text
mv dkim.private /etc/postfix/dkim.key
```

Danach ging es an */etc/default/opendkim*. Anders als in der Ubuntu-Dokumentation beschrieben, musste ich den Socket zum Lauschen hinzufügen, der unter Ubuntu wohl der Standard ist.

``` text
SOCKET="inet:8891@localhost"
```

Dann ging ich zurück zu */etc/opendkim.conf* und trug denselben Port direkt unter dem Eintrag *Selector* ein.

``` text
Domain    aheil.de 
KeyFile   /etc/postfix/dkim.key 
Selector  dkim
Socket    inet:8891@localhost
```

In der Datei /etc/postfix/main.cf ergänzte ich folgende Einträge:

``` text
milter_default_action = accept
milter_protocol = 2
smtpd_milters = inet:localhost:8891
non_smtpd_milters = inet:localhost:8891
```

Aus irgendeinem Grund hatte ich nun zwei DKIM-Einträge in meinen ausgehenden Mails. Ich musste *no_milters* in der Zeile *receive_override_options* meiner */etc/postfix/master.cf* ergänzen und ein wenig an der master.cf herumbasteln, bis alles wieder funktionierte.

``` text
-o receive_override_options=no_header_body_checks,no_unknown_recipient_checks,no_milters
```

Wo auch immer ihr die Schlüsseldatei erzeugt habt, liegt zusätzlich eine Datei dkim.txt. Sie enthält etwas wie

``` text
dkim._domainkey IN TXT ( "v=DKIM1; k=rsa; t=y; "
 "p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCZFYWrNHupXvZHvWJAo6aGB6sXYf+kpUIJv+BcP6NFiF9GBy26oYZKt6/ngCXmNAIY9+yReY8UxG5GIm/QnInbXWxwDXyD0MHD8HrhHyVa6JVqTncexm29M5Bbp/u0JI4ToOQwIQqpgTr0t9ADP8i76pbelYQ5IQDOwJRJQ2N1iQIDAQAB" ) ; ----- DKIM key dkim for aheil.de
```

Daraus den passenden DNS-Eintrag zu erstellen, schien der schwierigste Teil zu sein. Ihr müsst einen TXT-Eintrag ähnlich wie *dkim.\_domainkey.aheil.de* anlegen, natürlich mit eurer Domain. Hinein kommt einfach dieser Text:

``` text
v=DKIM1;
p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCZFYWrNHupXvZHvWJAo6aGB6sXYf+kpUIJv+BcP6NFiF9GBy26oYZKt6/ngCXmNAIY9+yReY8UxG5GIm/QnInbXWxwDXyD0MHD8HrhHyVa6JVqTncexm29M5Bbp/u0JI4ToOQwIQqpgTr0t9ADP8i76pbelYQ5IQDOwJRJQ2N1iQIDAQAB
```

Keine Anführungszeichen, keine Klammern, nichts außer dem obigen. Das hat mich eine ganze Weile gekostet, besonders da die DNS-Replikation nicht in Echtzeit erfolgt.

Bei mir sieht der Eintrag nun so aus:

![](/assets/img/blog/2018/05/dkim.png)

Startet anschließend OpenDKIM und startet Postfix neu, damit die Änderungen wirksam werden.

``` text
sudo service opendkim start
sudo service postfix restat
```

Was bedeutet das nun eigentlich? Empfängt ein Mailserver eure Mail, ist sie jetzt mit einem DKIM-Schlüssel signiert. In den Mail-Headern sieht das etwa so aus:

![](/assets/img/blog/2018/05/dkim2.png)

Anhand des zuvor angelegten DNS-Eintrags *dkim.\_domainkey* kann der Empfänger prüfen, ob die Signatur der Mail echt ist. Ein Mailserver, der den privaten Schlüssel nicht besitzt, kann die Mail wahrscheinlich nicht signieren und könnte als Spam-Server betrachtet werden.

# DMARC - Domain-based Message Authentication, Reporting & Conformance

Schließlich braucht man noch einen [DMARC](https://dmarc.org/)-Eintrag. Sind SPF und DKIM wie oben eingerichtet, geht man ähnlich vor wie beim DNS-Eintrag für DKIM.

Wieder legt ihr einen TXT-Eintrag im DNS an. Diesmal heißt er *\_dmarc.domain.TDL*, in meinem Fall also *\_dmarc.aheil.de*.

Ich habe einen relativ einfachen Eintrag erstellt:

``` text
v=DMARC1; p=none
```

p=none heißt: Ich verlange keine bestimmte Maßnahme für Mails, die bei der DMARC-Authentifizierung und dem Alignment durchfallen.

Am Ende sieht das in meinem DNS so aus:

![](/assets/img/blog/2018/05/dmarc.png)

# Zusammenfassung

Damit Google Mails vom eigenen Mailserver akzeptiert, sind nur wenige Schritte nötig. SPF, DKIM und DMARC einzurichten, ist im Grunde alles, was man braucht, wenn Google Mails vom handgestrickten Mailserver ablehnt. Die SPF- und DMARC-Einträge könnt ihr noch verfeinern, um die Richtlinien an eure persönlichen Ziele anzupassen. Wer sich näher für E-Mail-Architektur interessiert, für den ist vielleicht das Buch [Email Architecture, Design, and Implementations](https://amzn.to/2wE2cXM) von Kevin Thomas etwas.
