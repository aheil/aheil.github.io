---
title: "Verteilte Versionsverwaltung in der DSS-Evaluationsphase"
date: 2008-04-19 22:58:13
tags: ["webcomposition", "tools", "web engineering"]
description: "Dieser Beitrag gibt einen Einblick in die verteilte Versionsverwaltung in der Distributed and Self-organizing Systems Group. Normalerweise probiere ich gerne Neues aus, z. B. …"
---

Dieser Beitrag gibt einen Einblick in die verteilte Versionsverwaltung in der [Distributed and Self-organizing Systems Group](https://vsr.informatik.tu-chemnitz.de/). Normalerweise probiere ich gerne Neues aus, z. B. verteilte Versionsverwaltungssysteme wie GIT, Mercurial oder Bazaar. Derzeit basiert die Infrastruktur der Gruppe jedoch auf [Subversion](http://subversion.tigris.org/) als interner Versionsverwaltung.

In den nächsten Monaten beginnen wir mit den Studierenden, die am WebComposition/DGS-Ansatz arbeiten, eine Evaluationsphase auf Basis eines verteilten Versionsverwaltungskonzepts. Die Kernkomponenten des WebComposition-Projekts werden in einen eigenen Studierenden-Branch abgezweigt, in den alle Studierenden Änderungen committen können. Ausgehend von diesem Branch legen alle einen privaten Branch für lokale Änderungen an.

Der Koordinator (üblicherweise jemand aus dem DSS-Team) kümmert sich um die regelmäßige Forward Integration der Kernkomponenten in den Studierenden-Branch. Die Studierenden wiederum sind selbst für die Forward Integration in ihren eigenen Branch verantwortlich.

Nach Test und Evaluation können alle ihre Änderungen per Backward Integration in den zentralen Studierenden-Branch zurückführen. Die Gruppe, die am Projekt arbeitet, muss der Änderung vorher im LAKS-Meeting zustimmen.

Der Koordinator sorgt schließlich dafür, dass diese Änderungen auch in den ursprünglichen Trunk des Projekts zurückintegriert werden.

![Distributed Version Control at the DSS](/assets/img/blog/2008/04/image_21.webp)

Schritt 1: Eine lokale Arbeitskopie anlegen

Sucht zuerst einen Ort, an dem ihr die Arbeitskopie auschecken wollt. Legt einen Ordner an, z. B. branchesstudents, und checkt mit [Tortoise](http://tortoisesvn.tigris.org/) eine Arbeitskopie aus.

![Initial Checkout](/assets/img/blog/2008/04/image_15.png)

Wählt den [Studierenden-Branch](https://vsr.informatik.tu-chemnitz.de/repos/vsr/src/programs/dgs/branches/students) und den lokalen Ordner für die Arbeitskopie aus, um den Checkout zu starten.

![Branch](/assets/img/blog/2008/04/image_14.png)

Nach dem Checkout habt ihr eine lokale Arbeitskopie des Studierenden-Branches.

![Checkout Complete](/assets/img/blog/2008/04/image_13.png)

Schritt 2: Einen privaten Branch anlegen

Wählt 'Branch/tag' im Kontextmenü eurer Arbeitskopie.

![Branch](/assets/img/blog/2008/04/image_12.png)

Verwendet den Pfad eures privaten Projekts im Repository, um den Branch anzulegen.

![Copy (Branch/Tag)](/assets/img/blog/2008/04/image_17.png)

Schritt 3: Forward Integration der Änderungen aus dem Studierenden-Branch

Wurde der Studierenden-Branch aktualisiert, möchtet ihr diese Änderungen vielleicht in euren privaten Branch übernehmen. Wählt dazu den Ordner mit eurer lokalen Arbeitskopie und im Tortoise-Kontextmenü 'Merge...'.

![Merge Branches](/assets/img/blog/2008/04/image_19.png)

Wählt den Ordner im Repository, dessen Änderungen ihr übernehmen wollt. Wahrscheinlich ist das der Studierenden-Branch, die Pfade im Screenshot unten weichen also von euren ab. Wählt die Revision, ab der die Forward Integration beginnen soll, und dann die Revision, bei der sie enden soll. Üblicherweise ist das die Head-Revision. Committet nach dem Merge die Änderungen eurer Arbeitskopie in das Repository, und ihr seid fertig.

![Merge](/assets/img/blog/2008/04/image_25.png)

Mehr über Subversion und die obigen Schritte auf der Kommandozeile erfahrt ihr im [Subversion-Buch](http://svnbook.red-bean.com/).
