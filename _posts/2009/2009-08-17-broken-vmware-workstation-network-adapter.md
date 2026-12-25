---
title: "Defekter Netzwerkadapter in VMware Workstation"
date: 2009-08-17 07:52:47
tags: ["windows", "hacks", "how-to", "troubleshooting"]
description: "Nach dem Upgrade von Windows Vista auf Windows 7 kann es Probleme mit VMware Workstation und deren Netzwerkadapter geben."
---

Nach dem Upgrade von Windows Vista auf Windows 7 kann es Probleme mit [VMware Workstation](http://www.vmware.com/products/ws/) und deren Netzwerkadapter geben.

![VMware Workstation Error Message](/assets/img/blog/2009/08/image_3.png)

Richtet man in VMware Workstation eine NAT- oder Bridged-Verbindung ein, erscheint die Meldung

> *The virtual network drivers on the host are incompatible with the installed VMware application. Expected version 5. Please reinstall the product. Failed to connect virtual device Ethernet0.*

Stellt sicher, dass alle virtuellen Maschinen ausgeschaltet sind, und beendet VMware Workstation. Öffnet eine Eingabeaufforderung als Administrator und folgt den Schritten unten.

Zuerst **cd %windir%system32drivers**, dann nach der Datei **vmnetadapter.sys** suchen, mit rechts anklicken, **Details** wählen und die Version prüfen. Es sollte 4.0.2.0 sein. Falls die Datei nicht vorhanden ist:

**cd "%ProgramFiles(x86)%VMwareVMware Workstation"**

**rundll32 setupapi,InstallHinfSection VMnetAdapter1.Install 128 %CD%netadapter.inf**

**vnetlib -- install devices**

Damit werden die benötigten Adapter und Geräte installiert. Wechselt noch einmal mit **cd %windir%system32drivers** in das Verzeichnis und prüft, ob die Datei **vmnetadapter.sys** nun vorhanden ist.

![vmnetadapter.sys](/assets/img/blog/2009/08/image_10e0ffd8-8e35-4233-85fa-d0737bb2e6d5.png)

Nach einem Neustart des Hostsystems sollten die NAT-Einstellungen für die VMware-Netzwerkadapter wieder funktionieren. Der Wechsel in den Bridged-Modus führt wahrscheinlich zu einer weiteren Meldung.

![VMware Workstation Error Message](/assets/img/blog/2009/08/image_10.png)

Der Grund für die Meldung

> *The network bridge on device VMnet0 is not running. The virtual machine will not be able to communicate with the host or with other machines on your network.<br /> Failed to connect virtual device Ethernet0.*

könnte das fehlende **VMware Bridge Protocol** auf dem entsprechenden Netzwerkadapter des Hosts sein.

Öffnet das **Network and Sharing Center** und wählt **Change adapter settings**. Klickt mit rechts auf die Netzwerkverbindung, die ihr mit dem VMware-Netzwerkadapter verwenden wollt, und wählt **Properties**, **Install**, **Service** und schließlich **Add**. Nun könnt ihr das VMware Bridge Protocol auswählen. Falls der Eintrag fehlt, wählt **Have Disk…** und navigiert zu **%ProgramFiles(x86)%VMwareVMware Workstation**.

![VMware Bridge Protocol](/assets/img/blog/2009/08/image_6be47d7b-a162-41e3-9779-dc57cf49f519.png)

Startet nach der Installation des VMware Bridge Protocol die VMware Workstation neu und wählt den Bridged-Modus für den Netzwerkadapter.

![VMware Network Adapter](/assets/img/blog/2009/08/image_fc1118e9-a3e6-406b-9eda-5bc679caf17c.png)
