---
title: "Raspberry Pi: eine statische IPv4-Adresse einrichten"
date: 2019-08-16 09:00:47
tags: ["hacks", "raspberry", "linux"]
description: "Es trieb mich in den Wahnsinn, als ich die IP-Adresse meines Raspberry auf eine statische umstellen wollte. Ich änderte buchstäblich alles in /etc/network/interfaces und lud neu …"
---

Es trieb mich in den Wahnsinn, als ich die IP-Adresse meines Raspberry auf eine statische umstellen wollte. Ich änderte buchstäblich alles in /etc/network/interfaces und lud neu, startete neu und bootete das Gerät immer wieder.

``` text
iface eth0 inet static
address 192.168.0.207
netmask 255.255.255.0
network 192.168.0.0
broadcast 192.168.0.255
gateway 192.168.0.
```

Da die obige Konfiguration nicht viel half, fand ich heraus, dass man die Einstellungen je nach Raspberry-Modell an verschiedenen Stellen ändern muss.

Führt zuerst

``` text
cat /proc/cpuinfo
```

aus, um euer Modell zu bestimmen. Ihr erhaltet etwas wie

``` text
pi@raspberrypi:~ $ cat /proc/cpuinfo
processor    : 0
model name    : ARMv6-compatible processor rev 7 (v6l)
BogoMIPS    : 2.00
Features    : half thumb fastmult vfp edsp java tls
CPU implementer    : 0x41
CPU architecture: 7
CPU variant    : 0x0
CPU part    : 0xb76
CPU revision    : 7

Hardware    : BCM2708
Revision    : 0004
Serial        : 000000004715b608
```

und braucht davon die Hardware-Revision:

| Model and Pi Revision | 256MB | Hardware Revision Code from cpuinfo |
|----|----|----|
| Model B Revision 1.0 | 256MB | 0002 |
| Model B Revision 1.0 + ECN0001 (no fuses, D14 removed) | 256MB | 0003 |
| Model B Revision 2.0<br /> Mounting holes | 256MB | 0004<br /> 0005<br /> 0006 |
| Model A<br /> Mounting holes | 256MB | 0007<br /> 0008<br /> 0009 |
| Model B Revision 2.0<br /> Mounting holes | 512MB | 000d<br /> 000e<br /> 000f |
| Model B+ | 512MB | 0010 |
| Compute Module | 512MB | 0011 |
| Model A+ | 256MB | 0012 |
| Pi 2 Model B | 1GB | a01041 (Sony, UK)<br /> a21041 (Embest, China) |
| PiZero | 512MB | 900092 |

Je nach dieser Information gilt:

**Modell a**

Statische IP-Adressen in */etc/network/interfaces* sind nicht der "bevorzugte" Weg, da dieser veraltet und DHCPCD5 installiert ist.

**Modell b**

Statische IP-Adressen werden in /etc/dhcpcd.conf konfiguriert, und /etc/network/interfaces muss auf manual stehen.

``` text
iface eth0 inet manual
```

Das ist alles...
