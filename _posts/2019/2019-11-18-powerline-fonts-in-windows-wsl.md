---
title: "Powerline-Schriften in der Windows WSL"
date: 2019-11-18 12:29:36
tags: ["windows", "ubuntu", "windows terminal", "wsl", "powerline"]
description: "Wer wie ich gern an seiner Umgebung bastelt, landet vielleicht auch einmal in der Situation, dass er sich per SSH mit einem entfernten Server verbindet oder WSL nutzt und dafür …"
---

Wer wie ich gern an seiner Umgebung bastelt, landet vielleicht auch einmal in der Situation, dass er sich per SSH mit einem entfernten Server verbindet oder WSL nutzt und dafür Powerline-Schriften braucht. Und falls ihr euch fragt, was Powerline ist, bitte sehr:

> Powerline is a statusline plugin for vim, and provides statuslines and prompts for several other applications, including zsh, bash, tmux, IPython, Awesome and Qtile. 

![](/assets/img/blog/2019/11/image-2.png)

Das Problem entsteht, wenn das Hostsystem Windows ist und man wie ich viel mit SSH und WSL arbeitet.

[Stanley Meng bietet eine kompakte Anleitung](https://medium.com/@slmeng/how-to-install-powerline-fonts-in-windows-b2eedecace58), wie man Powerline-Schriften unter Windows zum Laufen bringt.

Sind die Schriften installiert, kann man sie z. B. für WSL auswählen:

![](/assets/img/blog/2019/11/image-3.png)

**Update (2019-11-18)**<br /> Als ich nach der neuen Schrift Cascadia Code mit Powerline-Glyphen suchte, wurde ich auf [Delugia](https://github.com/adam7/delugia-code/releases) hingewiesen, was tatsächlich Cascadia Code mit zusätzlichen Powerline-Glyphen ist.

Powerline: <https://github.com/powerline/powerline><br /> Powerline unter Windows: <https://medium.com/@slmeng/how-to-install-powerline-fonts-in-windows-b2eedecace58><br /> Bash on Ubuntu on WSL: <https://medium.com/@jrcharney/bash-on-ubuntu-on-windows-the-almost-complete-set-up-1dd3cb89b794><br /> Powerline-Schriften: <https://github.com/powerline/fonts><br /> Delugia-Schrift: <https://github.com/adam7/delugia-code/releases>
