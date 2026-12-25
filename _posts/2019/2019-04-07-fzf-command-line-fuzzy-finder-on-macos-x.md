---
title: "fzf: unscharfe Suche auf der Kommandozeile unter macOS X"
date: 2019-04-07 20:15:58
tags: ["apple", "bash", "mac", "macos", "tools"]
description: "Wer sein Terminal beherrscht, sieht immer aus wie ein Superheld. Deshalb versuche ich in meinen Vorlesungen, viel im Terminal vorzuführen, einfach als kleine Show. Vom wahren …"
---

Wer sein Terminal beherrscht, sieht immer aus wie ein Superheld. Deshalb versuche ich in meinen Vorlesungen, viel im Terminal vorzuführen, einfach als kleine Show.

Vom wahren Beherrschen des Terminals bin ich allerdings weit entfernt. Daher kam es mir gelegen, dass mich einer meiner Studierenden auf *reverse-i-search* hinwies, das es im Terminal gibt.

Mit dieser Rückwärtssuche kann man die zuvor im Terminal verwendeten Befehle durchsuchen. Das ist eine fantastische Funktion, die man unter macOS mit *control-r* aktiviert. Nach ähnlichen Befehlen kann man damit aber nicht suchen. Angezeigt werden immer nur exakte Treffer der Eingabe.

![reverse-i-search on macOS](/assets/img/blog/2019/04/image-2.png)

Um ähnliche Befehle zu finden, kann man *fzf* verwenden, eine unscharfe Suche für die Kommandozeile, die es auf GitHub gibt.

> It's an interactive Unix filter for command-line that can be used with any list; files, command history, processes, hostnames, bookmarks, git commits, etc.
>
> [](https://github.com/junegunn/fzf#pros)

## Installation unter macOS mit Homebrew

Bequem installieren lässt sich *fzf* mit Homebrew:

``` text
brew install fzf 
```

Bei mir war die Bash-Integration nach der Installation nicht verfügbar. Nach einigen Nachforschungen (vielleicht hatte ich die Anleitung nicht gut genug gelesen) merkte ich, dass man noch das Installationsskript ausführen muss:

``` text
/usr/local/opt/fzf/install
```

Letztlich schreibt die Installationsroutine *\[ -f ~/.fzf.bash \] && source ~/.fzf.bash* in die .*bashrc.* Auf dieses Problem war ich schon früher gestoßen. [Dieser Artikel auf Scripting OS X](https://scriptingosx.com/2017/04/about-bash_profile-and-bashrc-on-macos/) gibt eine Vorstellung davon, warum das nicht läuft.

> When you open a terminal application, it does not ask for login. You will just get a command prompt. In other versions of Unix or Linux, this will not run the `.bash_profile` but a different file `.bashrc`. The underlying idea is that the `.bash_profile` should be run only once when you login, and the `.bashrc` for every new interactive shell.<br />
>
> However, Terminal.app on macOS, does *not* follow this convention. When Terminal.app opens a new window, it will run `.bash_profile`. Not, as users familiar with other Unix systems would expect, `.bashrc`.<br />

Gelöst war das Problem schließlich, als ich die oben genannte Zeile in *.bash_profile* verschob und .bashrc löschte. Nach einem Neustart des Terminals waren die Tastenkürzel CTRL-R und CTRL-T wie erwartet verfügbar.

![fzf command-line fuzzy search](/assets/img/blog/2019/04/image-3.png)

Mit diesem kleinen Trick klappt die Installation von *fzf* unter macOS X Mojave recht gut.

## tl;dr

Mit *reverse-i-search* (unter macOS *control-r*) durchsucht ihr die zuvor im Terminal eingegebenen Befehle. Zusätzlich könnt ihr mit *fzf*, einer unscharfen Suche für die Kommandozeile, ähnliche Befehle und alles Mögliche andere finden.

Zur Installation:

- *brew install fzf*
- */usr/local/opt/fzf/install*
- *\[ -f ~/.fzf.bash \] && source ~/.fzf.bash* aus *.bashrc* nach *~/.bash_profile* kopieren (und *.bashrc* entfernen, falls nicht benötigt) oder *.bashrc* aus *.bash_profile* per source laden

Link: <https://github.com/junegunn/fzf>
