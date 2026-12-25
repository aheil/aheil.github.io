---
title: "Personal DevOps #3"
date: 2018-12-03 00:59:49
tags: ["devops", "ansible", "personal devops", "python"]
description: "Die meisten Voraussetzungen für meine automatisierte Servereinrichtung sind erfüllt, bei meinen allerersten Ansible-Playbooks stieß ich aber auf einige Probleme. Erste …"
---

Die meisten Voraussetzungen für meine automatisierte Servereinrichtung sind erfüllt, bei meinen allerersten Ansible-Playbooks stieß ich aber auf einige Probleme.

## Erste Ansible-Playbooks

Zunächst wollte ich mit einem recht einfachen Ping-Playbook beginnen, um sicherzustellen, dass Ansible die Server erreicht.

``` text
# Playbook to ping all hosts 
---
- hosts: all
  gather_facts: false
  tasks:
    - ping:
```

Als ich dieses Skript ausführte, stand ich sofort vor dem allerersten Fehler. Ich liebe es, wenn so etwas passiert. Nichts motiviert mehr als sofortige Fehlschläge wie dieser.

``` text
FAILED! => {
"changed": false,
"module_stderr": "Shared connection to xxx.xxx.xxx.xxx closed.\r\n",
"module_stdout": "/bin/sh: 1: /usr/bin/python: not found\r\n",
"msg": "MODULE FAILURE\nSee stdout/stderr for the exact error",
"rc": 127
}
```

Da ich mit einer minimalen Installation von Ubuntu 18.04 LTS begonnen habe, ist schlicht kein Python 2 installiert. Um die Ansible-Tasks auf dem Node auszuführen, wird aber Python benötigt. Ich habe in Ansible den Task *raw* verwendet, um die Paketlisten zu aktualisieren und das Paket *python-minimal* zu installieren. Zusätzlich habe ich das Paket *python2.7-apt* in diesen Bootstrapper aufgenommen, da es später gebraucht wird. Nach der Installation von Python lief das Ping-Playbook ohne Probleme.

``` text
# Bootstrap playbook to install python 2 and python-apt
# It checks first so no unecessary apt updates are performed
---
- hosts: all
  gather_facts: False
  
  tasks:
  - name: install python 2
    raw: test -e /usr/bin/python || (apt -y update && apt install -y python-minimal)
  - name: install python-apt 
    raw: test -e  /usr/lib/python2.7/dist-packages/apt || (apt install -y python2.7-apt)
```

Für beide Pakete prüfe ich, ob die entsprechenden Verzeichnisse auf dem Node existieren, um unnötige Updates zu vermeiden.

Hinweis: Um auf der Shell zu prüfen, ob ein Verzeichnis existiert, war die folgende Zeile sehr praktisch:

``` text
> [ -e /usr/lib/python2.7/dist-packages/apt ] && echo "Found" || echo "Not found"
```

Im zweiten Schritt erstellte ich ein Wartungs-Playbook, das die Pakete auf meinem Node aktualisiert.

``` text
# Playbook to update Ubuntu packages 
---
- hosts: all
  gather_facts: false
  tasks:
  - name: update and upgrade apt packages
    become: true
    apt:
      upgrade: yes
      update_cache: yes
      cache_valid_time: 86400
```

Bevor ich das Paket *python-apt* in den Bootstrapper aufnahm, bekam ich beim Probelauf des Playbooks den folgenden Fehler.

``` text
fatal: [xxx.xxx.xxx.xxx]: FAILED! => {"changed": false, "msg": "python-apt must be installed to use check mode. If run normally this module can auto-install it."}
```

## Fazit

Raketenwissenschaft ist das sicher nicht, aber ich habe nun ein paar grundlegende Skripte, um meinen Server auf einen Grundstand zu bringen, mit dem ich arbeiten kann.
