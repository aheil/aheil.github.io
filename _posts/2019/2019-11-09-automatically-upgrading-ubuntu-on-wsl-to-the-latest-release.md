---
title: "Ubuntu unter WSL automatisch auf die neueste Version aktualisieren"
date: 2019-11-09 23:35:14
tags: ["windows", "ansible", "ubuntu", "wsl"]
description: "Da ich mehrere Windows-Rechner mit identischer WSL-Einrichtung (Ubuntu) nutze, wollte ich all diese Instanzen automatisch aktuell halten. Die WSL richte ich mit Ansible-Skripten …"
---

Da ich mehrere Windows-Rechner mit identischer WSL-Einrichtung (Ubuntu) nutze, wollte ich all diese Instanzen automatisch aktuell halten.

Die WSL richte ich mit Ansible-Skripten ein. Da alle Dateien im Dateisystem des Hosts liegen (*\mnt\c\\..*), kann ich eine WSL-Instanz wegwerfen und innerhalb von Minuten eine neue erstellen.

Weil viele Pakete unter Ubuntu 18.04 LTS nicht verfügbar sind, habe ich einen kleinen Ansible-Task geschrieben, der meine WSL auf die neueste verfügbare Ubuntu-Version aktualisiert.

1.  Startet eure WSL-Instanz zum allerersten Mal und führt *sudo apt-get update* aus.
2.  Installiert Ansible mit *sudo apt-get install ansible*.
3.  Stellt sicher, dass die Ansible-Skripte auf dem Hostsystem liegen (z. B. *c:\dev\\..*).
4.  Startet eure WSL-Instanz und wechselt z. B. nach */mnt/c/dev*.
5.  Führt euer Ansible-Playbook mit *sudo* aus.

Die Version eurer Distribution könnt ihr mit *lsb_release -a* prüfen:

``` text
No LSB modules are available.
Distributor ID: Ubuntu
Description:    Ubuntu 19.04
Release:        19.04
Codename:       disco
```

Die Ansible-Tasks findet ihr [hier](https://gist.github.com/aheil/6d48a77ac44c83e00666d3c49ffd7890).

![](/assets/img/blog/2019/11/image.png)

GitHub Gist: <https://gist.github.com/aheil/6d48a77ac44c83e00666d3c49ffd7890>
