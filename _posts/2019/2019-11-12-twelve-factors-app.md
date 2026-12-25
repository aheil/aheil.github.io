---
title: "Twelve-Factor App"
date: 2019-11-12 21:52:21
tags: ["devops"]
description: "Welchen Prinzipien sollte man beim Bau moderner Anwendungen folgen? Twelve-Factor App ist eine Sammlung von Best Practices."
---

Welchen Prinzipien sollte man beim Bau moderner Anwendungen folgen? [Twelve-Factor App](https://12factor.net/) ist eine Sammlung von Best Practices.

> In the modern era, software is commonly delivered as a service: called *web apps*, or *software-as-a-service*. The twelve-factor app is a methodology for building software-as-a-service apps that.

Kurz gesagt umfasst sie die folgenden Aspekte:

I. Codebase<br /> Eine im Versionsmanagementsystem verwaltete Codebase, viele Deployments

II. Abhängigkeiten<br /> Abhängigkeiten explizit deklarieren und isolieren

III. Konfiguration<br /> Die Konfiguration in Umgebungsvariablen ablegen

IV. Unterstützende Dienste<br /> Unterstützende Dienste als angehängte Ressourcen behandeln

V. Build, Release, Run<br /> Build- und Run-Phase strikt trennen

VI. Prozesse<br /> Die App als einen oder mehrere zustandslose Prozesse ausführen

VII. Bindung an Ports<br /> Dienste durch das Binden von Ports exportieren

VIII. Nebenläufigkeit<br /> Mit dem Prozessmodell skalieren

IX. Einweggebrauch<br /> Robuster durch schnellen Start und problemloses Beenden

X. Dev-Prod-Vergleichbarkeit<br /> Entwicklung, Staging und Produktion so ähnlich wie möglich halten

XI. Logs<br /> Logs als Strom von Ereignissen behandeln

XII. Admin-Prozesse<br /> Admin- und Management-Aufgaben als einmalige Vorgänge behandeln

Link: <https://12factor.net/>
