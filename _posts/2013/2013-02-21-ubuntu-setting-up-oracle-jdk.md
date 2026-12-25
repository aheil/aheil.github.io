---
title: "Ubuntu: Oracle JDK einrichten"
date: 2013-02-21 15:17:57
tags: ["linux", "java", "troubleshooting"]
description: "Da das Java SDK von Oracle nicht Teil von Ubuntu ist, sind einige Schritte nötig, um Java auf einem Ubuntu-System einzurichten. Besonders bei einer 64-Bit-Version von Ubuntu …"
---

Da das Java SDK von Oracle nicht Teil von Ubuntu ist, sind einige Schritte nötig, um Java auf einem Ubuntu-System einzurichten. Besonders bei einer 64-Bit-Version von Ubuntu braucht es einen winzigen zusätzlichen Schritt, der einen in den Wahnsinn treibt, wenn man nicht fließend Ubuntu spricht.

Es gibt etliche Skripte und Tutorials dazu, wie man Oracles Java unter Ubuntu zum Laufen bringt. Nötig sind aber nur wenige Schritte:

Ladet das JDK von Oracles [Downloadseite](http://www.oracle.com/technetwork/java/javase/downloads/index.html) herunter und entpackt das Archiv mit *tar*. In meinem Fall verwenden wir die 32-Bit-Version des JDK.

``` text
tar -xvf ~/Downloads/jdk-7u15-linux-i586.tar.g
```

Legt einen Ordner an und verschiebt alles dorthin.

``` text
sudo mkdir -p /usr/lib/jvm/jdk1.7.0 
sudo mv jdk1.7.0_15/* /usr/lib/jvm/jdk1.7.0/
```

Richtet nun die symbolischen Links für *java*, *javac* und *javaws* ein.

``` text
sudo update-alternatives --install "/usr/bin/java" "java" "/usr/lib/jvm/jdk1.7.0/bin/java" 1
sudo update-alternatives --install "/usr/bin/javac" "javac" "/usr/lib/jvm/jdk1.7.0/bin/javac" 1
sudo update-alternatives --install "/usr/bin/javaws" "javaws" "/usr/lib/jvm/jdk1.7.0/bin/javaws" 1
```

Erstellt jetzt ein Bourne-Skript, das die Variable *JAVA_HOME* setzt und die Variable *PATH* aktualisiert. Falls ihr Vim noch nicht verwendet, installiert es mit

``` text
sudo apt-get install vim
```

und legt dann die Datei an:

``` text
sudo vim /etc/profile.d/java7.sh
```

Bearbeitet die Datei und fügt die folgenden Export-Anweisungen hinzu:

``` text
export JAVA_HOME=/usr/lib/jvm/jdk1.7.0
export PATH=$PATH:$JAVA_HOME/bin
```

Führt schließlich das Skript aus

``` text
source /etc/profile
```

und versucht, *java* aufzurufen. Bei einem frisch eingerichteten Ubuntu wie meinem wird das System wahrscheinlich melden:

``` text
bash: /usr/bin/java: No such file or directory
```

Was ist passiert? Wir haben eine 32-Bit-Version des JDK installiert. Wie eingangs erwähnt, läuft hier aber eine 64-Bit-Version von Ubuntu, und damit kommen wir zu der winzigen Kleinigkeit, die noch fehlt. Um die 32-Bit-Version auszuführen, braucht man ein zusätzliches Paket: *libc6-i386*.

> "This package includes shared versions of the standard C library and the standard math library, as well as many others. This is the 32bit version of the library, meant for AMD64 systems."

Installiert es also mit

``` text
sudo apt-get install libc6-i386
```

und versucht noch einmal, *java* auszuführen. Jetzt sollte es funktionieren.
