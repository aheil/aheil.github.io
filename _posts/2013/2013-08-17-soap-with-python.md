---
title: "SOAP mit Python"
date: 2013-08-17 12:13:42
tags: ["coding", "python"]
description: "Um einen SOAP-Service zu evaluieren, beschloss ich, gleich meine Python-Kenntnisse zu erweitern und den SOAP-Service mit Python anzusprechen. SOAP Web Services aus Dive Into …"
---

Um einen SOAP-Service zu evaluieren, beschloss ich, gleich meine Python-Kenntnisse zu erweitern und den SOAP-Service mit Python anzusprechen. [SOAP Web Services](http://www.diveintopython.net/soap_web_services/) aus [Dive Into Python](http://www.diveintopython.net/) schien ein recht guter Einstieg mit detaillierten Anweisungen zur Einrichtung der Python-Umgebung zu sein.

Als ich begann, den Artikel zur Installation der nötigen SOAP-Bibliotheken durchzuarbeiten, merkte ich schnell, dass Links nicht mehr funktionieren und verschiedene Informationen veraltet sind. Daher habe ich beschlossen, die Ergänzungen zur Einrichtung der SOAP-Bibliotheken für Python zusammenzufassen. In diesem Artikel geht es um *PyXML*, *fpconst* und *SOAPpy*.

**Voraussetzungen**<br /> Stellen wir zuerst sicher, dass Python installiert ist. Mit

``` text
where python
```

könnt ihr feststellen, welches Python über die Variable *PATH* aufgerufen wird. In meinem Fall ist es [Python 2.7](http://www.python.org/download/releases/2.7.5/) unter Windows 8.0.

![Python 2.7 on Windows 8.0](/assets/img/blog/2013/08/py1.png)**PyXML**<br /> PyXML ist nicht über <http://pyxml.sourceforge.net/> erreichbar. Stattdessen muss man die Seite direkt über [http://pyxml.sourceforge.net/topics/](http://pyxml.sourceforge.net/topics/%20) aufrufen. Leider ist die neueste dort unterstützte Version Python 2.4. Einen Windows-Installer für PyXML 0.8.4 für Python 2.7 findet ihr stattdessen im Blog [OddThinking](http://www.somethinkodd.com/oddthinking/2009/10/31/windows-installer-for-pyxml-0-8-4-for-python-2-6-x/%20).

Führt den Installer aus und achtet dabei nur darauf, die richtige Python-Installation auszuwählen.

![PyXML Installation Dialog](/assets/img/blog/2013/08/py2.png)Die Installation lässt sich mit der Python-Konsole recht einfach überprüfen.

``` text
>>> import xml
>>> xml.__version__
'0.8.4'
>>
```

**fpconst**<br /> Statt das Paket fpconst über den toten Link der University of Washington zu holen, findet man [fpconst 0.7.2 inzwischen im Python Package Index](https://pypi.python.org/pypi/fpconst/). Ladet das Archiv herunter, entpackt es in einen beliebigen temporären Ordner, wechselt dorthin und führt in der Konsole

``` text
python setup.py install
```

aus.

![fpconst Package installation](/assets/img/blog/2013/08/py3.png)Überprüft das installierte Paket wieder mit

``` text
>>> import fpconst
>>> fpconst.__version__
'0.7.2'
>>>
```

**SOAPpy**<br /> SOAPpy ist wahrscheinlich das Paket, das die meisten Kopfschmerzen bereitet. Zuerst nahm ich SOAPpy 0.12.0_rc1 aus dem Downloadbereich unter [http://pywebsvcs.sourceforge.net/.](http://pywebsvcs.sourceforge.net/%20) Die Installation machte mehr oder weniger Ärger. Außerdem wurde angekündigt, dass SOAPpy im Web-Service-Toolkit ZSI (Zolera SOAP Infrastructure) aufgehen soll. Wenn ihr ohnehin ZSI ausprobieren wollt, laufen Download und Installation ähnlich wie im obigen Beispiel mit

``` text
python setup.py install
```

Selbst die neueste Version von ZSI lässt sich mit Python 2.7 problemlos installieren.

Wer bei SOAPpy bleibt, holt sich am besten die [neueste Version (0.12.5) aus dem Python Package Index.](https://pypi.python.org/pypi/SOAPpy/) Entpackt man das Archiv und folgt den obigen Schritten, erhält man allerdings einen Importfehler.

``` text
Traceback (most recent call last):
  File "setup.py", line 7, in <module>
    from setuptools import setup, find_packages
ImportError: No module named setuptools
```

Um das zu lösen, geht zu [setuptools 0.9.8 im Python Package Index](https://pypi.python.org/pypi/setuptools/0.9.8#installation-instructions) und ladet [ez_setup.py](https://bitbucket.org/pypa/setuptools/raw/bootstrap/ez_setup.py) auf euren Rechner herunter. Führt das Skript mit

``` text
python ez_setup.py
```

aus, wodurch eine ganze Menge auf eurem Rechner kompiliert wird. Folgt den Anweisungen und fügt *C:\Python27\Scripts* zur Variable PATH hinzu.

> Once installation is complete, you will find an `easy_install.exe` program in your Python `Scripts` subdirectory. For simple invocation and best results, add this directory to your `PATH` environment variable, if it is not already present.

Geht zurück in den Downloadordner von SOAPpy 0.12.5 und führt noch einmal

``` text
python setup.py. install
```

aus. Das Ergebnis sollte am Ende etwa so aussehen:

``` text
...

Installed c:\python27\lib\site-packages\docutils-0.11-py2.7.egg
Searching for fpconst==0.7.2
Best match: fpconst 0.7.2
Adding fpconst 0.7.2 to easy-install.pth file

Using c:\python27\lib\site-packages
Finished processing dependencies for SOAPpy==0.12.5
```

Überprüft die Installation ein allerletztes Mal mit

``` text
>>> import SOAPpy
>>> SOAPpy.__version__
'0.12.5'
>>>
```

Nun sollten alle drei Pakete mit eurer Python-2.7-Installation einsatzbereit sein.
