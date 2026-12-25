---
title: "Last.fm ASP.NET-Widget"
date: 2007-08-05 20:43:52
tags: ["blog-o-sphere", ".net", "download"]
description: "Die Widgets von Last.fm lassen sich nicht wirklich anpassen. Die neuesten Flash-basierten Quilts sind im wahrsten Sinne des Wortes flashy, und die bildbasierten Charts überzeugen …"
---

Die [Widgets](http://www.last.fm/widgets/) von Last.fm lassen sich nicht wirklich anpassen. Die neuesten Flash-basierten Quilts sind im wahrsten Sinne des Wortes flashy, und die bildbasierten Charts überzeugen gestalterisch nicht. Also habe ich mich hingesetzt und ein kleines ASP.NET-Control geschrieben, das als Last.fm-Widget dient und das ich in meiner dasBlog-Installation einsetzen möchte. Dafür habe ich die von Last.fm bereitgestellten [Daten-Feeds](http://www.last.fm/feeds/) genutzt.

![Last.fm ASP.NET Widget](/assets/img/blog/2007/08/image61.png)

Voraussetzungen

1.  Ihr braucht ein Last.fm-Konto, das ihr [hier](http://www.last.fm/join/) anlegen könnt.

2.  Eventuell möchtet ihr [hier](http://www.last.fm/download/extras/) Plug-ins für euren Media Player herunterladen, um eure Musik zu scrobbeln.

Installation in einer ASP.NET-Webanwendung

1.  Die .zip-Datei [herunterladen](/assets/files/blog/2007/08/2007-08-05-lastfm.zip) und den Inhalt in das Verzeichnis der Webanwendung entpacken.
2.  Die folgende Zeile unterhalb des *page*-Tags einfügen, um das Control in der ASP.NET-Seite zu registrieren:
    ``` text
    <%@ Register Src="LastFmControl.ascx" TagName="lastfm" TagPrefix="uc" %>
    ```
3.  An der Stelle, an der das Control erscheinen soll, etwas Ähnliches einfügen wie
    ``` text
    <uc:lastfm 
      id="Lastfm1"
      runat="server"
      Url="http://ws.audioscrobbler.com/1.0/user/aheil/recenttracks.xml" 
      User="http://www.last.fm/user/aheil/">
    </uc:lastfm>
    ```
4.  Den Benutzernamen *aheil* durch euren eigenen ersetzen, es sei denn, ihr wollt meine zuletzt gespielte Musik auf eurer Seite anzeigen.

Installation in einer dasBlog-Installation

1.  Die .zip-Datei [herunterladen](/assets/files/blog/2007/08/2007-08-05-lastfm.zip) und den Inhalt in das Installationsverzeichnis von dasBlog entpacken.

2.  Die Datei *hometemplate.blogtemplate* eures dasBlog-Themes öffnen und das Control mit dem Makro *ASPNETControl* in die Seite einfügen.
    ``` text
    <%newtelligence.ASPNETControl("LastFmControl.ascx")%>
    ```

3.  Die Datei *LastFmcontrol.ascx.cs* öffnen und den Benutzernamen ändern, und zwar in

    ``` text
     private string _url = "http://ws.audioscrobbler.com/1.0/user/aheil/recenttracks.xml";
    ```

<!-- -->

1.  1.  und

``` text
private string _user  = "http://www.last.fm/user/aheil/";
```

es sei denn, ihr wollt meine zuletzt gespielte Musik in eurem Blog anzeigen.

Anpassung

Das Control verwendet viele CSS-*div*-Klassen, um sich möglichst flexibel anpassen zu lassen. Folgende Klassen werden verwendet:

``` text
.lastFmMain {}
.lastFmHeader{}
.lastFmItem {}
.lastFmItemTitle {}
.lastFmItemArtist {}
.lastFmFooter {}
```

Fügt diese *div*-Klassen einfach in eure CSS-Datei ein und passt sie an, damit sich das Control nahtlos in eure Webseite einfügt.

Die Klassen werden wie folgt verwendet, wobei sich *lastFmItem* wiederholt.

![Last.fm Control CSS Usage](/assets/img/blog/2007/08/image7.png)

Download

- [.zip-Datei herunterladen (3 KB)](/assets/files/blog/2007/08/2007-08-05-lastfm.zip)

Einige Anmerkungen

In dieses Control habe ich nicht viel Aufwand gesteckt. Diesen Eintrag zu schreiben hat länger gedauert als das Control selbst, und das nicht nur, weil meine Vorabversion des Windows Live Writer zweimal abgestürzt ist. Es gibt einiges, was man verbessern könnte, etwa die Parameter auf den Benutzernamen reduzieren, das Last.fm-Icon hinzufügen usw. Wer ein ausgefeilteres dasBlog-Makro sucht, sollte sich [Alexander Groß' Last.fm-Makro](http://www.therightstuff.de/2006/01/22/Audioscrobbler+Plugin+For+DasBlog.aspx) ansehen.
