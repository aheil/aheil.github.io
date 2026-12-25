---
title: "Tests schreiben, solange sie automatisiert sind"
date: 2019-08-15 22:12:30
tags: ["testing", "bash"]
description: "Oft werde ich gefragt, wie man etwas automatisch testen kann oder wie man etwas überhaupt testen kann. Besonders wenn es kein Testframework gibt oder gab. Meine Antwort war immer …"
---

Oft werde ich gefragt, wie man etwas automatisch testen kann oder wie man etwas überhaupt testen kann. Besonders wenn es kein Testframework gibt oder gab. Meine Antwort war immer dieselbe:

> It doesn't matter. As long the tests are autmated.

Testframeworks sind mit der Zeit entstanden. Sie waren nicht von Anfang an da. Vielleicht gibt es für euer Problem noch kein Testframework. Das heißt aber nicht, dass ihr nicht testen könnt.

In meinem [Nebenprojekt EIP-PlantUML](https://github.com/aheil/EIP-PlantUML/) wurde ein Fehler gemeldet. Nach etwas Analyse fand ich heraus, dass ein Syntaxproblem in einem String in einer Definitionsdatei die Ursache war. Das Problem: Den Fehler sieht man erst, wenn das Ergebnis als Bild gerendert ist. Wie testet man das?

Ich schrieb einfach ein Bash-Skript, das stattdessen die Definitionen prüft. Das ist alles. Es endet mit dem Exit-Code 0 oder mit 1, wenn der Test fehlschlägt. So kann ich es später in eine Testsuite einbinden, auch wenn ich jetzt noch nicht weiß, wie die aussehen wird.

![](/assets/img/blog/2019/08/image-6.png)

Das Testskript selbst ist recht einfach und verwendet grep in einem Shell-Skript.

``` text
#!/bin/bash
Red=$'\e[1;31m'
Green=$'\e[1;32m'
Clear=$'\e[0m'

count=$(grep 'r_label' -c ../EIP_Elements.puml)

if [ "$count" -eq "0" ] ; then
    echo "$Green PASSED:$Clear No issues detected."
    exit 0
else
    echo "$Red FAILED:$Clear Issues detected."
    grep 'r_label' -n ../EIP_Elements.puml
    exit 1
fi
```
