---
title: "Fallstricke bei Entrypoints in der Mac-o-Windolinux-Docker-Welt"
date: 2019-05-06 22:57:44
tags: ["devops", "ansible", "knowledge base", "docker"]
description: "Ich arbeite teils auf meinem MacBook mit macOS, teils auf meinem Windows-Laptop mit Windows 10 und Ubuntu WSL. Ich arbeite in Visual Studio Code unter Windows und führe zugleich …"
---

Ich arbeite teils auf meinem MacBook mit macOS, teils auf meinem Windows-Laptop mit Windows 10 und Ubuntu WSL. Ich arbeite in Visual Studio Code unter Windows und führe zugleich Ansible-Skripte in meinem Ubuntu WSL auf derselben Codebasis aus. Was soll da schon schiefgehen? Während ich die letzten Abende mit Debugging verbrachte, vergaß ich das Offensichtliche völlig. Dabei sollte ich es besser wissen.

## CRLF und LF

Wenn ich auf meinem Windows-Rechner arbeite, vergesse ich regelmäßig die Dateiformate. In vielen Fällen sind die Systeme heute sehr robust, beim Erstellen von Docker-Containern kann das aber in einem großen FUBAR enden. Meldet euer frisch gebauter Container mit Entrypoint-Skript bei *docker-compose up* etwas wie

``` text
standard_init_linux.go:xxx: exec user process caused "no such file or directory"
```

dann prüft das Dateiformat des Entrypoint-Skripts und stellt es auf *LF* um. Visual Studio Code macht einem das zumindest leicht.

![](/assets/img/blog/2019/05/image.png)

## To bash or not to bash

Seht ihr genau denselben Fehler, prüft das Entrypoint-Skript noch einmal. Verwendet es wie meines *bash*?

![](/assets/img/blog/2019/05/image-1.png)

Dann stellt sicher, dass *bash* in eurem Image installiert ist, etwa mit der folgenden Zeile. Ich vergesse regelmäßig, *bash* zu installieren, versuche aber immer wieder, es zu verwenden.

``` text
apk add bash
```

## Keine Berechtigung

Begegnet euch noch eine obskure Meldung wie

``` text
standard_init_linux.go:xxx: exec user process caused "permission denied"
```

dann prüft die Berechtigungen des Entrypoint-Skripts.

``` text
chmod +x entrypoint.sh 
```

sollte es auf eurem Host richten. Da ich mein Deployment mit Ansible durchführe, verwende ich einen Task wie diesen:

{% raw %}
``` text
 
- name: Copy entrypoint.sh file
  copy:
    src: entrypoint.sh
    dest: "{{ install_dir }}/entrypoint.sh"
    owner: root
    group: root
    mode: 0755
    force: yes
```
{% endraw %}

Ich bin noch nicht sicher, ob *755* und *root* Best Practices sind oder geändert werden sollten.
