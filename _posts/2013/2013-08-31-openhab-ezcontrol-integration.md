---
title: "EZControl in openHAB einbinden"
date: 2013-08-31 06:12:30
tags: ["hack-the-planet", "gadgets", "hardware"]
description: "Das Projekt openHAB beobachte ich schon länger. Nun fand ich endlich Zeit, es auszuprobieren, und versuchte, einen Teil meiner vorhandenen Hausautomationshardware mit openHAB …"
---

Das Projekt [openHAB](http://code.google.com/p/openhab/) beobachte ich schon länger. Nun fand ich endlich Zeit, es auszuprobieren, und versuchte, einen Teil meiner vorhandenen Hausautomationshardware mit openHAB einzurichten.

Als allererstes Testobjekt wählte ich mein [EZControl XS1](http://www.ezcontrol.de/).

**Lernen auf die harte Tour**

Bevor ich in die Details gehe, möchte ich von meinen Erfahrungen aus den ersten Stunden mit openHAB berichten.

Zunächst einmal haben die Mitwirkenden (derzeit 38) das Projekt großartig dokumentiert. Installation und Konfiguration funktionieren recht gut. Dasselbe gilt für die grundlegende Einrichtung der Entwicklungsumgebung (z. B. wenn man ein eigenes Binding implementieren will).

Leider muss man viele Details kennen, um das System zum Laufen zu bringen, und die sieht man nicht auf den ersten Blick. Man muss sich durch Gruppen, Wiki und Demodateien wühlen, viel ausprobieren und viele frustrierende Fehler erleben. Hat man einmal herausgefunden, wie es funktioniert, ist es nicht schwer zu merken. Manche Punkte sind im Nachhinein so einfach, dass klar ist, warum sie im Wiki gar nicht erwähnt werden. Wer aber noch nie mit openHAB zu tun hatte, muss es auf die harte Tour lernen.

Nicht zu vergessen: Hier ist eine Liste von Quellen, die ihr unbedingt prüfen solltet, wenn ihr bei eurer allerersten Einrichtung feststeckt:

- die offizielle [Projektseite von openHAB](http://code.google.com/p/openhab/)
- das [Wiki](http://code.google.com/p/openhab/wiki/Architecture?tm=6) mit Anleitungen zu Installation, Einrichtung von Bindings usw.
- das [Newsarchiv](http://code.google.com/p/openhab/wiki/NewsArchive), das man per Google durchsuchen kann
- das [Forum](https://groups.google.com/forum/#!forum/openhab), ebenfalls per Google durchsuchbar
- das äußerst wertvolle [Wiki mit Beispielen](https://code.google.com/p/openhab-samples/wiki/Sidebar?tm=6)

Lasst Letzteres auf keinen Fall aus. Viele eurer Fragen werden dort beantwortet. Einige Details fehlen vielleicht noch, aber dort sollte man zuerst nachsehen.

Das soll keine Kritik an der Dokumentation sein. Sie ist großartig, man merkt nur, dass sie von denen geschrieben wurde, die das System implementiert haben. Dabei vergisst man manchmal die trivialen Kleinigkeiten, die man für den Einstieg wissen muss.

**Das EZControl XS1 einrichten**

Die meisten Geräte an meinem EZControl sind Sensoren des [ELV-Systems FHZ 1x00](http://www.elv.de/fhz-1000-system.html) und Funkempfänger von [intertechno](http://www.intertechno.at/).

Der Bequemlichkeit halber habe ich die Konfigurations-App auf meinen internen Webserver hochgeladen.

![XS1 Setup](/assets/img/blog/2013/08/xs1setup1.png)

Im Moment interessieren mich nur die Sensoren im Reiter Sensors.

![Sensors](/assets/img/blog/2013/08/sensors2.png)

Ich wollte bei der Einrichtung des XS1 mit openHAB unabhängig von der Datenstruktur sein. Daher muss man nur wissen, wie man die Sensoren benannt hat.

**Schalter**

Stellt vorab sicher, dass das [HTTP-Binding](http://code.google.com/p/openhab/wiki/HttpBinding) installiert ist, da es sowohl für Schalter als auch für Sensoren verwendet wird.

Schalter kann man über die REST-Schnittstelle des XS1 direkt ansprechen. Dazu braucht man nur die Nummer des Schalters, die man in der Konfigurationsdatei *\*.items* als Query-Parameter angibt, etwa *number=2*.

``` text
Switch Switch_Balcony_gBalcony "Balkon" (gBalcony) {http=">[ON:GET:http://192.168.0.242/control?cmd=set_state_actuator&number=2&function=1] >[OFF:GET:http://192.168.0.242/control?cmd=set_state_actuator&number=2&function=2]" }
```

**Sensoren**

Auch die Sensoren kann man über das HTTP-Binding vom XS1 abfragen. Dazu nehme ich die XML-Ausgabe des XS1, in meinem Fall unter *http://192.168.0.242/xml*.

![XS1 XML](/assets/img/blog/2013/08/XS1_XML.png)

Um den passenden Wert eines Sensors auszulesen, habe ich eine XSL-Transformation erstellt:

``` text
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">
    <xsl:output indent="yes" method="xml" encoding="UTF-8" omit-xml-declaration="yes"/>
    <xsl:template match="/">
        <xsl:value-of select="xml/data/*[text()='Arbeitszimmer_Temp']/following-sibling::node()"/>
    </xsl:template>
</xsl:stylesheet>
```

Das XSL ist recht einfach: Es nimmt den Wert des Knotens, der auf den Knoten mit dem angegebenen Sensornamen folgt. So wirken sich strukturelle Änderungen am XS1 oder sogar der Austausch eines Sensors nicht auf die openHAB-Konfiguration aus.

Erstellt für jeden Sensorwert, den ihr in openHAB verwenden wollt, ein XSL und legt es in der Ordnerstruktur von openHAB unter *configurations* im Ordner *transform* ab.

![XSLT Transformations](/assets/img/blog/2013/08/transform.png)

Wieder in der Konfigurationsdatei *\*.items* hole ich über das HTTP-Binding das XML für jeden Knoten und wende die Transformation an, was einen einzelnen Wert ergibt.

``` text
Number Temp_gOffice "Temperatur [%.1f °C]" (gOffice) { http="%lt;[http://192.168.0.242/xml:10000:XSLT(Arbeitszimmer_Temp.xsl)]"}
Number Hum_gOffice "Feuchtigkeit [%.1f %%]" (gOffice) { http="<[http://192.168.0.242/xml:10000:XSLT(Arbeitszimmer_Hum.xsl)]"}
```

Das funktioniert recht gut, allerdings wird das XML für jeden Wert neu vom XS1 geholt. Für Version 1.3 von openHAB ist ein Cache geplant. Dann würde das XML nur einmal abgerufen, und das Binding würde die Daten aus dem Cache holen.

![Sensor Values using the HTTP Binding](/assets/img/blog/2013/08/iphone.png)

Einmal eingerichtet, dauert es nur wenige Minuten, neue Sensoren oder Schalter über das XS1 hinzuzufügen: die Konfiguration in *.\*items* um neue HTTP-Bindings ergänzen, das XSLT kopieren und anpassen und natürlich die Sensoren und Schalter am XS1 anlegen.
