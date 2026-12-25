---
title: "Personal DevOps #2"
date: 2018-12-02 17:33:52
tags: ["devops", "personal devops"]
description: "Obwohl ich das strukturiert angehen wollte, ist der Einstieg in dieses Thema ein ziemliches Durcheinander. Man muss alles einrichten und alle Teile zusammenfügen, bevor man …"
---

Obwohl ich das strukturiert angehen wollte, ist der Einstieg in dieses Thema ein ziemliches Durcheinander. Man muss alles einrichten und alle Teile zusammenfügen, bevor man vernünftig arbeiten kann.

## Einen Server besorgen

Zunächst habe ich mir einen neuen Root-Server geholt. Auf diesem installiere ich Ubuntu 18.04 LTS. Bei [Netcup](https://www.netcup.de/) fand ich ein großartiges Angebot und bestellte einfach einen neuen Root-Server mit unbegrenztem Traffic.

So kann ich Stück für Stück von meinem alten, handgestrickten Server auf den neuen umziehen, statt den alten auf einen Schlag zu ersetzen. Läuft alles, migriere ich die Daten und ändere die DNS-Einträge auf den neuen Server.

## macOS als Control Machine für Ansible

Bei einem solchen Projekt sollte man vom ersten Moment an mit Problemen rechnen. Bei mir begann es schon, als ich Ansible unter macOS installieren wollte. Warum ich Ansible gegenüber Chef und Puppet vorgezogen habe, erkläre ich später.

Ein natives Ansible-Paket gibt es für macOS nicht. Stattdessen kann man Homebrew verwenden. Ist [Homebrew](https://brew.sh/) bereits installiert, sollte der folgende Befehl genügen.

``` text
> brew install ansible
```

Bei mir endete das allerdings schon mit Fehlern:

``` text
xcrun: error: invalid active developer path (/Library/Developer/CommandLineTools),
missing xcrun at: /Library/Developer/CommandLineTools/usr/bin/xcrun
```

Da meistens die neueste macOS-Version Mojave der Grund sein dürfte, installiert

``` text
> xcode-select --install
```

die Kommandozeilentools als Teil von Xcode. Danach sollte der Homebrew-Befehl wunderbar funktionieren. Schließlich ist Ansible auf meinem lokalen Laptop verfügbar, der nun meine Control Machine ist.

## Den SSH-Zugang einrichten

Normalerweise deaktiviere ich auf einem Server alle passwortbasierten Logins und erlaube nur Logins mit RSA-Schlüssel. Wie man den Schlüssel erzeugt, steht in der [Anleitung auf ssh.com](https://www.ssh.com/ssh/copy-id#sec-Generate-an-SSH-Key).

Zum Hochladen des Schlüssels braucht man ssh-copy-id. Auch das ist unter macOS wieder nicht verfügbar und muss so installiert werden:

``` text
> brew install ssh-copy-id
```

Nun kann man den Schlüssel hochladen:

``` text
> ssh-copy-id -i ~/.ssh/key user@host
```

Bisher plane ich, dass das der einzige Schritt direkt auf dem Server war. Alle künftigen Einstellungen, auch das Deaktivieren des reinen Passwortzugangs, sollen über Ansible-Skripte erfolgen.

## Ein Repository einrichten

Als (ehemaliger) Entwickler mache ich fast nichts, ohne mein Zeug in eine Versionsverwaltung zu legen. Für meine Ansible-Skripte habe ich ein privates GitHub-Repository eingerichtet. Zwar nutze ich bei der Arbeit derzeit GitLab und Subversion und betreibe zu Hause einen Subversion-Server, inzwischen lege ich aber fast alles in GitHub-Repositorys ab. Daher kommt mir Github gerade recht.

## Warum Ansible?

Zur Automatisierung gibt es mehrere Frameworks. Ein großer Vorteil von Ansible ist, dass man nur eine einzige sogenannte Control Machine braucht. Weitere Ansible-Infrastruktur ist nicht nötig. Ist Ansible wie oben beschrieben installiert, kann es losgehen. Bei Puppet hat man es wieder mit einem Server und Agents zu tun und am Ende mit laufenden Daemons. Das ist z. B. zur Verwaltung der 100 Server meines Teams bei der Arbeit ein sinnvoller Ansatz, für den privaten Einsatz aber völlig übertrieben. Dasselbe gilt für Chef. Deshalb habe ich mich für Ansible entschieden: Es scheint mir für den privaten Einsatz gut geeignet, hat wenig Overhead und bietet die wenigsten Angriffsvektoren.

Wer Ansible nicht kennt, dem empfehle ich das folgende 14-minütige Video, das einen guten Überblick über die Möglichkeiten gibt. Die letzten vier Minuten könnt ihr überspringen, da es dort um Red Hats Ansible Tower für Unternehmen geht.

[Eingebetteter Inhalt: fast.wistia.net](https://fast.wistia.net/embed/iframe/qrqfj371b6)
