---
title: "Schneller mit dem Windows Snipping Tool dank Verknüpfungen"
date: 2019-03-04 12:10:58
tags: ["tools", "windows"]
description: "Auf meinem aktuellen Firmenlaptop kann ich kaum zusätzliche Tools installieren, um produktiver zu arbeiten. Aus Sicht der Firma verständlich, für mich sehr frustrierend. Eine der …"
---

Auf meinem aktuellen Firmenlaptop kann ich kaum zusätzliche Tools installieren, um produktiver zu arbeiten. Aus Sicht der Firma verständlich, für mich sehr frustrierend. Eine der Aufgaben, die ich mehrmals am Tag erledige, ist ein Screenshot. Leider kann ich Tools wie mein geliebtes [SnagIt](https://www.techsmith.de/snagit.html) nicht installieren.

Stattdessen verwende ich viel das Windows Snipping Tool. Jedes Mal *Ctrl + Esc* zu drücken, *Snip* zu tippen und dann auf *New* zu klicken, wird mit der Zeit aber lästig. Also beschloss ich, mir einen sofortigen Snip einzurichten.

Sucht das Snipping Tool und navigiert per Rechtsklick zu seinem Speicherort auf der Festplatte.

![Snipping Tool Context Menu in the Windows Start Menu](/assets/img/blog/2019/03/image.png)

Kopiert die Verknüpfung aus diesem Ordner und benennt sie um. Ich habe sie in den Ordner *Prg* in meinem Home-Verzeichnis kopiert, in dem ich Programme, Batch-Dateien und Verknüpfungen ablege.

![Copying the Windows Snipping Tool Shortcut from its original location to another folder](/assets/img/blog/2019/03/image-1.webp)

Klickt nun mit der rechten Maustaste auf die Verknüpfung und nehmt folgende kleine Änderungen vor:

1.  Fügt der Befehlszeile in der Verknüpfung den Parameter */clip* hinzu.
2.  Optional: Legt ein Tastenkürzel fest, falls euch der Windows-Standard nicht gefällt (in meinem Fall *Windows+Shift+I*).

![Properties of the Snipping Tool Properties UI](/assets/img/blog/2019/03/image-2.png)

Zum Schluss habe ich diese Verknüpfung in die Taskleiste gelegt, um mit einem einzigen Mausklick sofort einen Clip zu erstellen.

So erstellt ihr über die Verknüpfung direkt einen Clip. Mit dem Parameter */clip* lässt sich das Snipping Tool in halb automatisierten Abläufen einsetzen, aber auch über das eben festgelegte Tastenkürzel.

Wer nur das Standard-Tastenkürzel sucht, startet den Clip-Modus des Snipping Tools mit *Windows+Shift+S*.

Bedenkt, dass der Clip im Modus */clip* direkt in der Windows-Zwischenablage landet und man nach dem Screenshot nicht auf die Oberfläche des Snipping Tools zugreifen kann.

## tl;dr

Das Windows Snipping Tool hat einen Parameter */clip*, mit dem man von der Kommandozeile aus sofort einen Clip erstellt, ohne den Dialog zu öffnen. Alternativ geht das mit *Windows+Shift+S*.
