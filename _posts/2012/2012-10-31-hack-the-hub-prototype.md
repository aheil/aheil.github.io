---
title: "Hack-The-Hub-Prototyp"
date: 2012-10-31 16:43:17
tags: ["hack-the-planet"]
description: "Dieser Tage habe ich die erste Ladung Hardware für mein neues Hausautomationsprojekt bestellt. Neben all den Sensoren und Aktoren, die ich in unser Zuhause einbauen will, möchte …"
---

Dieser Tage habe ich die erste Ladung Hardware für mein neues Hausautomationsprojekt bestellt. Neben all den Sensoren und Aktoren, die ich in unser Zuhause einbauen will, möchte ich aber auch so viele Geräte wie möglich überwachen und steuern. Daher habe ich einen kleinen Prototyp gebaut, der prüft, ob einige meiner Geräte online sind.

Kandidaten für den Prototyp waren:

- Thecus N4200PRO (NAS)
- Lexmark Optra S 1255 (LAN-fähiger Laserdrucker)
- Canon PIXMA MG3150 (WLAN-fähiger Tintenstrahldrucker/Scanner)

Mein erster Gedanke war, zur Überwachung ein Tool wie [Icinga](https://www.icinga.org/) zu verwenden. Es ist Open Source, wird gut gepflegt und von vielen IT-Profis in großen Unternehmen genutzt. Icinga basiert auf NAGIOS und bietet eine REST-API und einen AddOn-Mechanismus. Der Aufwand, alles von Grund auf zu lernen, war mir aber zu groß.

Fürs Erste wollte ich nur einen [Prototyp](http://en.wikipedia.org/wiki/Prototype), um zu überprüfen, ob meine Ideen funktionieren oder ob es Showstopper gibt.

Die Verfügbarkeit programmatisch mit einem einfachen *ping* zu prüfen, war recht einfach, da das NAS und der Laserdrucker beide eine statische IP-Adresse haben. Der WLAN-fähige Tintenstrahldrucker bekommt seine IP-Adresse dagegen dynamisch vom DHCP-Server.

Vom Tintenstrahldrucker ist nur die [MAC-Adresse](http://en.wikipedia.org/wiki/MAC_address) bekannt. Chris Pietschmann hat aber einen [schönen Beitrag darüber geschrieben, wie man arp.exe in eine kleine .NET-Klasse verpackt](http://pietschsoft.com/post/2009/11/08/Resolve_IP_Address_And_Host_Name_From_MAC_Address_using_CSharp_and_Windows_ARP_Utility.aspx).

Für alle, die ARP nicht kennen: ARP steht für **Ethernet Address Resolution Protocol** und wurde [ursprünglich in RFC 826 spezifiziert](http://tools.ietf.org/html/rfc826). *arp.exe* ist ein kleines Windows-Kommandozeilentool, mit dem man die Adressübersetzungstabellen ansehen kann.

> “Displays and modifies the IP-to-Physical address translation tables used by address resolution protocol (ARP).”

Darauf aufbauend habe ich einen kleinen Client geschrieben, der prüfen kann, ob ein beliebiges Gerät, das TCP/IP spricht, erreichbar ist, sofern entweder die IP oder die MAC bekannt ist.

![Hack-The-Hub Prototype](/assets/img/blog/2012/10/thehub.png)
