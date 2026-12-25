---
title: "Docker Compose UI: fast eine gute Sache"
date: 2019-05-30 15:30:27
tags: ["tools", "docker", "docker-compose"]
description: "Derzeit verwalte ich alle Docker-Container auf meinen Servern mit Ansible. Um neue Container einzurichten, neue Images zu testen oder im Notfall zu debuggen, verbinde ich mich …"
---

Derzeit verwalte ich alle Docker-Container auf meinen Servern mit Ansible. Um neue Container einzurichten, neue Images zu testen oder im Notfall zu debuggen, verbinde ich mich aber per SSH mit meinem Server und bastle viel auf der Shell herum.

#### Vielversprechende Verwaltung von Docker Compose im Web?

Ich stieß auf [Docker Compose UI](https://github.com/francescou/docker-compose-ui), das eine schöne webbasierte Oberfläche für Docker Compose bietet.

> Docker Compose UI is a web interface for Docker Compose.
>
> The aim of this project is to provide a minimal HTTP API on top of Docker Compose while maintaining full interoperability with Docker Compose CLI.
>
> The application can be deployed as a single container, there are no dependencies nor databases to install.

Es kommt selbst als Docker-Image, was die Installation wirklich einfach macht. Um es lokal zu testen, checkt einfach das GitHub-Repository aus und führt docker-compose up aus.

![](/assets/img/blog/2019/05/image-13.png)

Das Demoprojekt zum Laufen zu bringen, war recht einfach. Aber...

#### Die Sache hat einen Haken

- Als ich Docker Compose UI auf einem meiner Server ausrollte, zeigte es weiterhin die Demoprojekte an, obwohl ich die gesamte Konfiguration geändert hatte.
- Die Dokumentation des Projekts ist dabei nicht die beste.
- Auch nachdem ich alle Dateien mit grep durchsucht hatte, fand ich keinen Hinweis darauf, woher die Demoprojekte kommen.
- Für mich sieht es so aus (ich kann mich irren), als wären die Demodaten fest in das Docker-Image eingebaut.
- Das GitHub-Projekt wurde zuletzt vor etwa 12 Monaten aktualisiert.

#### Fazit

Docker Compose UI wäre ein sehr nützliches Projekt. Es wirkt auf mich allerdings ziemlich verwaist. Zwar gibt es 12 Mitwirkende, der allerletzte Pull Request ist aber seit 2017 offen. Die Readme wurde zuletzt 2018 aktualisiert. Vielleicht sehe ich mir das Projekt irgendwann genauer an oder erstelle einen Fork. Bis dahin muss es auf der Bank bleiben.

Link: [https://github.com/francescou/docker-compose-ui ](https://github.com/francescou/docker-compose-ui)
