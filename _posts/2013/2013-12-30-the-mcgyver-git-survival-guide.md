---
title: "Der Git-Survival-Guide nach McGyver"
date: 2013-12-30 20:10:34
tags: ["tools", "git", "how-to"]
description: "Die Arbeit mit Versionsverwaltungssystemen gehört zu den elementaren Fähigkeiten jedes Softwareentwicklers. Über die Jahre habe ich mit CVS, Subversion, SourceSafe, Perforce und …"
---

Die Arbeit mit Versionsverwaltungssystemen gehört zu den elementaren Fähigkeiten jedes Softwareentwicklers. Über die Jahre habe ich mit CVS, Subversion, SourceSafe, Perforce und Mercurial gearbeitet. Bei Microsoft habe ich viel mit Source Depot und dem Microsoft Team Foundation Server gearbeitet. Zu Hause betreibe ich mein eigenes SVN-Repository. Tatsächlich fühle ich mich nicht wohl, wenn ich Quellcode nicht einchecken kann.

Für meine persönlichen Projekte funktioniert Git, besonders Github, recht gut. Seit das openHAB-Projekt aber von Google Code (Mercurial) zu [GitHub](https://github.com/openhab/openhab) umgezogen ist, habe ich immer wieder mit etlichen Problemen in Git zu kämpfen. Derzeit haben wir mehr als ~~50~~ 60 Forks und sehr häufige Pull Requests. Seinen lokalen Branch ständig synchron zu halten, ist daher unvermeidlich.

**Keinerlei Abstraktion**<br /> Das Schlimmste an Git ist, dass Benutzeroberfläche und Konsolenbefehle die Implementierung von Git Bit für Bit widerzuspiegeln scheinen. Ich habe das Gefühl, dass es für den Benutzer null Abstraktion gibt. Und wer an nicht verteilte Systeme wie SVN oder TFS mit einfachem Synchronisieren und Committen gewöhnt ist, den können die Konzepte hinter Git in den Wahnsinn treiben.

**Kleine Schritte**<br /> Es klingt offensichtlich, aber versucht, nur kleine Commits ins Repository zu machen. Je mehr Mitwirkende es gibt, desto schwieriger kann das Mergen werden. Und je weniger Erfahrung ihr mit Git habt, desto kleiner sollten eure Check-ins sein. Committet einzelne Dateien und kleine Änderungen so isoliert wie möglich. Das macht euch das Leben so viel leichter.

**Tägliche ~~Routine~~ Konflikte**<br /> Zur täglichen Routine gehört es, den lokalen Branch zu holen und zu mergen:

``` text
git fetch upstream
git merge upstream/master
```

Normalerweise sollte das recht gut klappen, es sei denn, es gibt Änderungen an lokalen Dateien, die gar nicht oder noch nicht gemergt werden sollen.

``` text
Updating e21a751..349468b
error: Your local changes to the following files would be overwritten by merge:
        foo/bar/buzz.ext
Please, commit your changes or stash them before you can merge.
Aborting
```

Um den Merge für diese Änderungen zu vermeiden, legt sie mit Stash beiseite:

``` text
git stash
```

Führt den Merge durch und holt die Änderungen dann aus dem Stash zurück.

``` text
git stash pop
```

Auch das sollte normalerweise funktionieren, sofern der Merge nicht zu einem Konflikt führt, der sich nicht automatisch lösen lässt.

``` text
Auto-merging foo/bar/buzz.ext
CONFLICT (content): Merge conflict in foo/bar/buzz.ext
```

Führt einfach

``` text
git mergetool
```

aus, um die Probleme zu lösen, und versucht erneut, die Änderungen aus dem Stash zu holen.

**Nur aus dem Repository löschen**<br /> Um eine Datei aus dem Repository zu entfernen, lokal aber zu behalten, führt Folgendes aus:

``` text
git rm --cached myfile.c
```

Bedenkt, dass Git diese Datei sofort als neu erkennt. *rm* funktioniert auch mit Ordnern. Das ist sehr praktisch, wenn man versehentlich Dateien eincheckt, die nicht eingecheckt werden sollten.

**Früh sichern, oft sichern**<br /> Falls ihr nicht wisst, was passieren wird, z. B. bei einem größeren Refactoring, sichert den aktuellen Stand direkt nach einem Commit in einem neuen Branch:

``` text
git branch my-backup-work
```

**Auf den Remote-Stand zurücksetzen**<br /> Damit hatte ich ziemlich zu kämpfen, da ich Änderungen in meinem Fork eingecheckt hatte, bestimmte Dateien aber auf die aktuelle Revision des ursprünglichen Repositorys (weder des lokalen Branches noch des Forks) zurücksetzen musste.

Setzt dazu eure Arbeitskopie auf den Upstream-Master zurück:

``` text
git remote update
git reset --hard upstream/master
```

Pusht danach diesen neuen Branch-Head in euer Origin-Repository und ignoriert dabei, dass es kein Fast-Forward ist:

``` text
git push origin +master
```

Das sieht dann etwa so aus:

``` text
Fetching origin
Fetching upstream
remote: Counting objects: 685, done.
remote: Compressing objects: 100% (336/336), done.
remote: Total 507 (delta 249), reused 321 (delta 87)
Receiving objects: 100% (507/507), 6.57 MiB | 146.00 KiB/s, done.
Resolving deltas: 100% (249/249), completed with 64 local objects.
From https://github.com/aheil/example
   f55f8b0..e060456  master     -> upstream/master
macbook-pro:example andreas$
```

**Zu einer bestimmten Revision zurückkehren**<br /> Das ist einfach: Man gibt Git den Hash der Revision an, die man auschecken will. Das funktioniert recht gut, man muss aber immer die Sichtbarkeit des Branches bedenken. Um die Erreichbarkeit in Git zu verstehen, lest am besten [diesen Artikel](http://think-like-a-git.net/sections/graph-theory/reachability.html).

``` text
git checkout e095 -- somefolder/somefile
```

**Fazit**<br /> Meiner ganz persönlichen Meinung nach ist Git Sch\*\*\*e, wenn man an zentrale Repositorys gewöhnt ist. Wer viel mit Mercurial gearbeitet hat, für den ist Git einfach zu komplex. Git ist nicht abstrakt genug. Wenn ich an Code arbeite, möchte ich 99 % der Zeit mit dem Code und 1 % mit der Versionsverwaltung verbringen, nicht umgekehrt. Bei der Arbeit an Open-Source-Projekten verschwende ich derzeit einen Großteil meiner Zeit mit Git.

Wahrscheinlich werde ich nie einen eigenen Git-Server einrichten und betreiben (ich betreibe einen SVN-Server und hatte vorher CVS), und wahrscheinlich werde ich auch keine Git-Server betreuen (bei der Arbeit habe ich allerdings Server für Microsoft TFS, SVN und CVS betreut).

Git ist großartig, wenn es um eine Art Massenzusammenarbeit geht (bisher habe ich aber nichts gefunden, was Mercurial für denselben Zweck nicht auch böte). Solange alle nett miteinander spielen, funktioniert es einfach großartig.

Da es über Git noch viel mehr zu lernen gibt, solltet ihr vielleicht zu [Pro Git](http://www.amazon.de/gp/product/1430218339/ref=as_li_ss_tl?ie=UTF8&camp=1638&creative=19454&creativeASIN=1430218339&linkCode=as2&tag=aheilde-21) greifen, um tiefere Einblicke zu bekommen.
