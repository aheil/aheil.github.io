---
title: "Automatisierung der Hausautomation"
date: 2019-12-29 04:09:24
tags: ["automation", "ansible", "raspberry", "ubuntu", "arm", "node-red", "mqtt"]
description: "Nachdem wir in unserem Podcast viel darüber geredet haben, habe ich endlich mit meinem Projekt \"Automatisierung der Hausautomation\" begonnen. Was ich bisher getan habe: einen …"
---

Nachdem wir in [unserem Podcast](https://podcast.hack-the-planet.tv) viel darüber geredet haben, habe ich endlich mit meinem Projekt "Automatisierung der Hausautomation" begonnen.

Was ich bisher getan habe: einen [Raspi 4 mit Ubuntu Server](https://ubuntu.com/download/raspberry-pi) eingerichtet, komplett mit Ansible provisioniert. Außerdem scheint der [Kernel-Bug](https://www.hackster.io/news/canonical-pledges-full-raspberry-pi-support-warns-of-usb-bug-in-ubuntu-19-10-on-the-raspberry-pi-4-f8675109ba5d), durch den USB-Geräte an der 4-GB-Version des Raspi 4 ausfallen, in den neuesten verfügbaren Binaries behoben zu sein.

MQTT, InfluxDB, Telegraf und Node-Red mit Ansible in Docker-Containern deployt.

Meinen allerersten Node-Red-Flow geschrieben, um Daten in den Broker und die Datenbank zu bekommen:

![](/assets/img/blog/2019/12/image-2.png)

Die Daten werden aus meinem [EZcontrol XS1](http://www.ezcontrol.de/content/view/36/28/) gelesen, was mit Node-Red überraschend einfach ist.

> The EZcontrol XS1 integration for Home Assistant allows you to observe and control devices configured on the XS1 Gateway. Please have a look at the official docs for using this gateway.

Ich war mir nicht sicher, ob die Ressourcen des Raspberry ausreichen, es scheint aber noch reichlich Luft (RAM, CPU) auf dem Gerät zu sein.

![](/assets/img/blog/2019/12/image-3.png)

Andererseits kann ich Dienste mit Ansible bei Bedarf auch auf andere (weitere) Nodes deployen.

Leider ist [docker-ce für Ubuntu 19.10 Eoan noch nicht verfügbar](https://docs.docker.com/install/linux/docker-ce/ubuntu/). Daher schlägt das Hinzufügen der Docker-Repositorys fehl.

Ein einfacher Workaround ist, stattdessen die Repositorys für *disco* hinzuzufügen.

![](/assets/img/blog/2019/12/image-4.png)

Der Ansible-Code dafür ist recht einfach:

``` text
- name: Add stabel repository 
  apt_repository: 
    repo: deb [arch=amd64] https://download.docker.com/linux/ubuntu "disco" stable
    state: present  
```

Außerdem stieß ich auf einige Probleme mit Ansible unter Ubuntu auf dem Raspi und Python. Daher habe ich Python 2.7 vollständig deinstalliert und stattdessen in meiner Inventory-Datei Python 3 für das Zielsystem eingestellt.

``` text
[raspi]
raspi4

[raspi:vars]
ansible_python_interpreter=/usr/bin/python3
```

Es gab noch weitere Probleme, vor allem weil es für verschiedene Dinge, die ich suchte, keine Releases für ARM aarch64 gibt. Auch unterstützen die offiziellen Docker-Images, die ich verwendet habe, kein Alpine auf ARM v8 / aarch64, da [Alpine diese Zielarchitektur offenbar](https://wiki.alpinelinux.org/wiki/Alpine_on_ARM) noch nicht unterstützt.

Weitere Bits und Bytes folgen bald...
