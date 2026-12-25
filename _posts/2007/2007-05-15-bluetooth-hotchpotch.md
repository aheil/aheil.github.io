---
title: "Bluetooth-Mischmasch"
date: 2007-05-15 22:01:17
tags: ["troubleshooting", "windows"]
description: "Seit dem ersten Tag liefere ich mir mit meinem Toshiba m400 buchstäblich einen epischen Kampf. Deshalb war ich nicht überrascht, als mein Kollege Frank Prengel von Microsoft …"
---

Seit dem ersten Tag liefere ich mir mit meinem Toshiba m400 buchstäblich einen epischen Kampf. Deshalb war ich nicht überrascht, als mein Kollege [Frank Prengel](http://blogs.msdn.com/frankpr/) von Microsoft Deutschland Ärger mit seinem m400 hatte, als er eine Demo mit dem [Microsoft Robotics Studio](http://www.microsoft.com/robotics/) (MSRS) vorbereitete.

Sein erster Verdacht galt dem April CTP 1.5 des MSRS. Tatsächlich bekam er Fehler wie

``` text
<?xml version="1.0" encoding="utf-8" ?>
 <s:Fault xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:d=http://schemas.microsoft.com/xw/2004/10/dssp.html xmlns:s="http://www.w3.org/2003/05/soap-envelope">
 <s:Code> 
 <s:Value>s:Receiver</s:Value> 
 <s:Subcode>
  <s:Value>d:OperationFailed</s:Value>
  </s:Subcode> 
 </s:Code> 
 <s:Reason>
 <s:Text>Unabled to configure Lego NXT</s:Text>
 </s:Reason>
</s:Fault>
```

Der Fehler ist in der Tat das unglückliche Ergebnis einer ungünstigen Kombination von Soft- und Hardware. Schauen wir also, was wir haben:

- Ein Toshiba m400
- Windows Vista
- Microsoft Robotics Studio 1.5 April CTP, installiert
- Ein Lego NXT

Laut Dokumentation benötigt der NXT den Bluetooth-Stack von Widcomm oder XP SP2. Ich kenne mein m400 allerdings deutlich besser als die Leute von Lego. Vielleicht bemerkt ihr nach der Installation der Lego-Software (für RCX oder NXT) die Meldung, dass die Lego-Software nicht mit dem Toshiba-BT-Stack funktioniert!? Mit dem Toshiba-BT-Stack hat es also etwas Besonderes auf sich... Zum Glück braucht man mit dem MSRS weder Treiber noch Software, um den NXT zu betreiben. Die mitgelieferten Services des MSRS reichen völlig aus.

1.  Deinstalliert den Microsoft-Bluetooth-Stack
2.  Installiert das neueste [Toshiba-m400-BIOS](http://www.csd.toshiba.com/cgi-bin/tais/su/su_sc_dtlViewDL.jsp?soid=1707174&moid=1209152&rpn=PPM40U&BV_SessionID=@@@@0961767544.1179328989@@@@&BV_EngineID=ccchaddklmhledgcgfkceghdgngdgnj.0&ct=DL&all_docs=false)
3.  Installiert den Toshiba [BT-Stack für Windows Vista](http://www.csd.toshiba.com/cgi-bin/tais/su/su_sc_dtlViewDL.jsp?soid=1603878&moid=1209152&rpn=PPM40U&BV_SessionID=@@@@0961767544.1179328989@@@@&BV_EngineID=ccchaddklmhledgcgfkceghdgngdgnj.0&ct=DL&all_docs=false)
4.  Installiert den [Toshiba BT Monitor](http://www.csd.toshiba.com/cgi-bin/tais/su/su_sc_dtlViewDL.jsp?soid=1603883&moid=1209152&rpn=PPM40U&BV_SessionID=@@@@0961767544.1179328989@@@@&BV_EngineID=ccchaddklmhledgcgfkceghdgngdgnj.0&ct=DL&all_docs=false).

Jetzt könnt ihr eure BT-fähigen Geräte einfach mit dem m400 koppeln. Im Folgenden seht ihr einen iRobot Create und einen Lego NXT, die mit meinem m400 gekoppelt sind.

![Toshiba Blootooth Settings](/assets/img/blog/2007/05/toshi_bt_stack3.png)

Frank hat bestätigt, dass seine Demo nach diesen Schritten jetzt "wie am Schnürchen" läuft.
