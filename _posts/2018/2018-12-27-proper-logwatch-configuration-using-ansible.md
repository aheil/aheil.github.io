---
title: "Logwatch mit Ansible richtig konfigurieren"
date: 2018-12-27 17:26:30
tags: ["devops", "ansible", "personal devops", "monitoring"]
description: "Auf dem Weg zu einem ordentlichen Monitoring für meinen Server habe ich gerade Logwatch installiert, um täglich eine Zusammenfassung der jüngsten Ereignisse auf dem Rechner zu …"
---

Auf dem Weg zu einem ordentlichen Monitoring für meinen Server habe ich gerade Logwatch installiert, um täglich eine Zusammenfassung der jüngsten Ereignisse auf dem Rechner zu bekommen. Prometheus, Grafana, Icinga usw. sehe ich mir später an. Fürs Erste wollte ich nur eine kurze Übersicht, was täglich auf dem Rechner los ist. Dabei musste ich einen merkwürdigen Fehler *No such file or directory* beheben.

Ich entschied mich also für [Logwatch](https://sourceforge.net/p/logwatch/wiki/Home/) als schlanke Lösung für meine Bedürfnisse.

### Installationsskript

Das Ansible-Skript zur Installation von Logwatch ist unkompliziert:

{% raw %}
``` text
- name: Install logwatch
  apt:
    name: logwatch
    state: latest 
  tags:
    - logwatch

- name: Create logwatch.conf file for customisations
  file:
    path: /etc/logwatch/conf/logwatch.conf
    state: touch
  tags:
    - logwatch

- name: E-Mail to 
  lineinfile:
    dest: /etc/logwatch/conf/logwatch.conf
    regexp: "^MailTo ="
    line: "MailTo = {{ logwatch_email }}"
    state: present
  tags:
    - logwatch

- name: Set detail  
  lineinfile:
    dest: /etc/logwatch/conf/logwatch.conf
    regexp: "^Detail ="
    line: "Detail = {{ logwatch_detail }}"
    state: present
  tags:
    - logwatch
```
{% endraw %}

### Konfiguration und Fehlersuche

Im Grunde habe ich zwei Parameter gesetzt, die E-Mail-Adresse und den gewünschten Detailgrad des Berichts. Wichtig ist die Reihenfolge, in der Logwatch die Konfigurationseinstellungen anwendet. Den Empfehlungen folgend habe ich nichts an dieser Konfigurationsdatei geändert:

``` text
/usr/share/logwatch/default.conf/logwatch.conf
```

Stattdessen habe ich die Datei hierhin kopiert:

``` text
/etc/logwatch/conf/
```

Der Grund ist die Reihenfolge, in der Logwatch nach Konfigurationsparametern sucht. Jeder Schritt überschreibt dabei den vorherigen.

- */usr/share/logwatch/default.conf/\**
- */etc/logwatch/conf/dist.conf/\**
- */etc/logwatch/conf/\**
- Die Kommandozeilenargumente des Skripts

Letztlich landete ich bei folgendem Fehler:

``` text
/etc/cron.daily/00logwatch:
/var/cache/logwatch No such file or directory at /usr/sbin/logwatch line 634.
run-parts: /etc/cron.daily/00logwatch exited with return code 2
```

Um das zu beheben, **kopiert die ursprüngliche Konfiguration nicht an einen der anderen Orte**. Ich hatte das getan, weil ich einer Empfehlung gefolgt war. Stattdessen lege ich nun per touch eine neue Konfigurationsdatei an und setze die beiden Parameter *MailTo=* und *Detail=*. Beide werden in meinen Skripten über Ansible-Variablen gesetzt. Die zusätzliche Konfigurationsdatei sieht nun ziemlich langweilig aus:

MailTo = mail@example.org<br /> Detail = Low

Man kann diese Parameter auch beim Aufruf des Skripts im Cronjob angeben. Mit Ansible sähe die Änderung so aus:

{% raw %}
``` text
lineinfile: 
  dest: /etc/cron.daily/00logwatch                
  regexp: "^/usr/sbin/logwatch"               
  line: "/usr/sbin/logwatch --output mail --mailto {{ logwatch_email }} --detail {{ logwath_detail }}"               
  state: present 
  create: yes
```
{% endraw %}

Ich habe mich entschieden, den Aufruf im Cronjob zu ändern, auch wenn man nie sicher sein kann, dass sich die Datei bei Paket-Updates nicht ändert. Dasselbe dürfte für die Konfigurationsdatei an ihrem ursprünglichen Ort gelten.

## tl;dr

Richtet man Logwatch mit Ansible ein, kann der Cronjob merkwürdige Fehler vom Typ "No such file or directory" melden. Das lässt sich vermeiden, indem man zusätzliche Konfigurationseinstellungen an den passenden Orten ablegt.
