---
title: "exa automatisiert in der WSL installieren"
date: 2020-01-07 21:42:58
tags: ["tools", "ansible", "ubuntu", "wsl"]
description: "Kürzlich wurde ich durch diesen Tweet von Mathias auf exa aufmerksam."
---

Kürzlich wurde ich durch diesen Tweet von [Mathias](https://twitter.com/oocx) auf [exa](https://the.exa.website/) aufmerksam.

![](/assets/img/blog/2020/01/image-5.webp)

Die Installation ist ziemlich einfach. Es sei denn, man verwendet Ubuntu (als WSL), denn dafür gibt es kein Paket. Aber auch das Kompilieren ist recht unkompliziert.

> 1\. Download and install Rust for your platform.
>
> 2\. Install `libgit2` and `cmake`.
>
> 3\. To download the latest version, run:` git clone https://github.com/­ogham/exa.git`
>
> 4\. Run `make install` in the new directory to compile and install exa into `/usr/local/bin`.

Wie ihr vielleicht wisst, richte ich alle meine WSL-Instanzen mit [Ansible](https://www.ansible.com/) ein. Ganz so einfach war es dann doch nicht. Zwei Abende später war aber eine Ansible-Rolle fertig, die das vollautomatisch erledigt.

[Gist auf GitHub](https://gist.github.com/aheil/387336a46938ff5c53ea51a1591f6ca5)

Damit diese Rolle funktioniert, müsst ihr noch die Variablen *exa_dir* und *rust_dir* setzen. So bekommt ihr nicht nur ein großartiges Tool, sondern das auch noch vollautomatisch in eure Ubuntu-WSL.

Link: <https://the.exa.website/><br /> Gist: <https://gist.github.com/aheil/387336a46938ff5c53ea51a1591f6ca5>
