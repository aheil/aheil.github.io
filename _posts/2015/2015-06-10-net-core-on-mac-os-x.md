---
title: ".NET Core unter Mac OS X"
date: 2015-06-10 19:10:52
tags: [".net", "netcore"]
description: "Nachdem MSFT begonnen hat, .NET Core als Open Source zu veröffentlichen, hat es schließlich auch seinen Weg auf mein Mac OS gefunden. Am einfachsten scheint es zu sein, die .NET …"
---

Nachdem MSFT begonnen hat, .NET Core als Open Source zu veröffentlichen, hat es schließlich auch seinen Weg auf mein Mac OS gefunden.

Am einfachsten scheint es zu sein, die *.NET Execution Environments* nach der Anleitung auf [Github](https://github.com/dotnet/coreclr/blob/master/Documentation/install/get-dotnetcore-dnx-osx.md) mit [Homebrew](http://www.brew.sh/) zu installieren.

``` text
sudo brew tap aspnet/dnx
sudo brew update
sudo brew install dnvm
```

![Installation von .NET Core via Homebrew](/assets/img/blog/2015/06/aheil_dnvm2.png)

Nachdem man *dnvm* mit

``` text
source dnvm.sh
```

registriert hat, sollte man .NET Core mit den folgenden *dnvm*-Befehlen installieren können:

``` text
dnvm upgrade -u
sudo dnvm install latest -r coreclr -u
```

Aus irgendeinem Grund stieß ich ständig auf Probleme wie

``` text
Installing to /Users/andreas/.dnx/runtimes/dnx-mono.1.0.0-beta6-12004
find: /Users/andreas/.dnx/runtimes/dnx-mono.1.0.0-beta6-12004/bin/: No such file or directory
chmod: /Users/andreas/.dnx/runtimes/dnx-mono.1.0.0-beta6-12004/bin/dnx: No such file or directory
```

Zuerst versuchte ich, *dnvm* selbst zu aktualisieren, und lief wieder in Probleme:

``` text
foo@mac-pr:~/.dnx$ dnvm update-self
~/.dnx/dnvm/dnvm.sh doesn't exist. This command assumes you have installed dnvm in the usual location and are trying to update it. If you want to use update-self then dnvm.sh should be sourced from ~/.dnx/dnvm 
andreas@mac-pro:~/.dnx$ 
```

Auch die fehlenden Ordner und Links von Hand anzulegen

``` text
sudo mkdir ~/.dnx/dnvm; 
sudo ln -s /usr/local/Cellar/dnvm/1.0.0-dev/bin/dnvm.sh ~/.dnx/dnvm/dnvm.sh
```

und dnvm.sh direkt aus *~/.dnx/dnvm* per source zu laden, half nicht.

Jedes Mal endete der Aufruf von

``` text
dmvm update-self 
```

etwa so:

``` text
Downloading dnvm.sh from https://raw.githubusercontent.com/aspnet/Home/dev/dnvm.sh 
Warning: Failed to create the file /Users/andreas/.dnx/dnvm/dnvm.sh: 
Warning: Permission denied
```

Als allerletzten Versuch wollte ich das Ganze als *su* ausführen. Anders als auf Linux-Systemen ist root unter Mac OS aber standardmäßig nicht aktiviert. Daher musste ich den Root-Benutzer erst nach [diesen Schritten](https://support.apple.com/en-us/HT204012) aktivieren.

Nun kann man *su* in jedem Terminal ausführen.

![su on Mac OS](/assets/img/blog/2015/06/su3.png)

``` text
Determining latest version
Latest version is 1.0.0-beta6-12004 
Downloading dnx-mono.1.0.0-beta6-12004 from https://www.myget.org/F/aspnetvnext/api/v2
Download: https://www.myget.org/F/aspnetvnext/api/v2/package/dnx-mono/1.0.0-beta6-12004
######################################################################## 100.0%
Installing to /var/root/.dnx/runtimes/dnx-mono.1.0.0-beta6-12004
Adding /var/root/.dnx/runtimes/dnx-mono.1.0.0-beta6-12004/bin to process PATH
Setting alias 'default' to 'dnx-mono.1.0.0-beta6-12004'
```

Jetzt läuft auch

``` text
dnvm install latest -r coreclr -u
```

erfolgreich durch, und man kann seine erste .NET-Anwendung auf dem Mac schreiben und ausführen.

Leider sind alle installierten Dateien nur für root verfügbar, wenn man den obigen Anweisungen gefolgt ist.
