---
title: "Eigene Suchanbieter im Internet Explorer 7"
date: 2008-12-27 09:09:01
tags: ["how-to", "tools", "web"]
description: "Noch eine schöne, wenig bekannte Funktion im Internet Explorer 7: Eigene Suchanbieter lassen sich recht einfach hinzufügen. Im Auswahlmenü des Suchfelds kann man zwischen den …"
---

Noch eine schöne, wenig bekannte Funktion im Internet Explorer 7: Eigene Suchanbieter lassen sich recht einfach hinzufügen. Im Auswahlmenü des Suchfelds kann man zwischen den installierten Suchanbietern wählen.

![Search Providers Menu](/assets/img/blog/2008/12/image_3.png)

Um weitere hinzuzufügen, wählt man im Menü *Find More Providers…*

![Add Search Providers to Internet Explorer](/assets/img/blog/2008/12/image7.png)

Geht nun zu eurer Lieblingssuchmaschine und sucht nach *TEST.* Ich habe das für den Übersetzungsdienst [Beolingus](http://dict.tu-chemnitz.de/dings.cgi?lang=en&service=deen&opterrors=0&optpro=0&query=TEST&iservice=&comment=) gemacht. Fügt die URL der Suche ein und vergebt einen Namen für den neuen Suchanbieter.

![Create your own Search Provider](/assets/img/blog/2008/12/image_81.png)

Das ist das XML, das für die Installation verwendet wird. Klickt auf Install, und schon könnt ihr über das Suchfeld im IE 7 direkt auf diesen Suchanbieter zugreifen.

``` text
<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">
  <ShortName>Beolingus</ShortName>
  <Description>Beolingus provider</Description>
  <InputEncoding>UTF-8</InputEncoding>
  <Url type="text/html" template="http://dict.tu-chemnitz.de/dings.cgi?lang=en&service=deen&opterrors=0&optpro=0&query={searchTerms}&iservice=&comment=" />
</OpenSearchDescription>
```

Wer die Einstellungen später ändern möchte, findet sie unter *Tools / Internet Options / Change Search Defaults Settings*.

Es war das erste Mal, dass ich mit diesen Einstellungen des Internet Explorers gespielt habe, und ich bin durchaus positiv überrascht.

![Change Search Defaults Dialog](/assets/img/blog/2008/12/image_121.png)
