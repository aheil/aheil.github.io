---
name:  GitLeech
title: GitLeech
tools: [gitlab, python, macos, windows, linux]
image: /assets/img/gitleech.png
description: Sichert einzelne GitLab-Projekte oder ganze Kursgruppen samt Untergruppen in einem geprüften Archiv, für macOS, Windows und Linux.
---

# GitLeech

**GitLeech** sichert ein GitLab-Projekt oder eine ganze Gruppe mit allen Untergruppen in einem einzigen Archiv. Entstanden ist es, um vergangene Lehrveranstaltungen mit allen Studierendenprojekten aufzubewahren.

{% include gitleech-downloads.html %}

![GitLeech beim Sichern einer Kursgruppe](/assets/img/gitleech.png)

## Was wird gesichert?

- alle Git-Repositories mit vollständiger Historie
- der GitLab-Export jedes Projekts, unter anderem mit Issues, Merge Requests, Kommentaren und Wiki
- Projektdetails, Mitglieder, Pipelines und Jobs als JSON

Nicht enthalten sind unter anderem Job-Logs, Artefakte, Registries und CI/CD-Variablen. Das fertige Archiv (`.tar.gz`) wird geprüft, bevor die temporären Dateien gelöscht werden.

## Voraussetzungen

- [Git](https://git-scm.com/downloads) ab Version 2.31
- ein GitLab-Zugriffstoken mit dem Scope `api`, weitere Scopes sind nicht nötig
- die Rolle Maintainer oder Owner in jedem Projekt

Für den Export erzeugt der GitLab-Server pro Projekt eine Datei. Dabei kann GitLab E-Mails verschicken und einen vorhandenen Export ersetzen.

## Erste Schritte

1. GitLeech [herunterladen](#download) und entpacken.
2. Die App starten:
   - **macOS:** GitLeech in den Ordner *Programme* ziehen und öffnen. Blockiert macOS den ersten Start, unter *Systemeinstellungen → Datenschutz & Sicherheit* auf **Dennoch öffnen** klicken.
   - **Windows:** `GitLeech.exe` starten. Erscheint SmartScreen, auf **Weitere Informationen** und dann **Trotzdem ausführen** klicken.
   - **Linux:** `GitLeech/GitLeech` ausführen.
3. Die Adresse des Projekts oder der Gruppe einfügen, das Token eingeben und den Zielordner wählen.
4. Auf **Download and archive** klicken.

Das Token wird nur für den Export verwendet und nicht gespeichert.
