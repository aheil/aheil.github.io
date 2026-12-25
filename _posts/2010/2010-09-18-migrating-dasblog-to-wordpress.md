---
title: "Migration von dasBlog zu Wordpress"
date: 2010-09-18 18:03:11
tags: ["web", "how-to", "wordpress"]
description: "In den letzten Jahren lief mein Blog mit der Engine dasBlog. Als ich 2004 anfing, das Blog auf meinem eigenen Server zu hosten, entschied ich mich für dasBlog, weil es keine …"
---

In den letzten Jahren lief mein Blog mit der Engine [dasBlog](http://www.dasblog.info/). Als ich 2004 anfing, das Blog auf meinem eigenen Server zu hosten, entschied ich mich für dasBlog, weil es keine Datenbank im Hintergrund brauchte, alles in XML speicherte und eine hervorragende Volltextsuche über die XML-Inhalte bot. Außerdem schien eine Blog-Engine auf Basis von ASP.NET die richtige Wahl zu sein, da ich mit der Technologie vertraut war. Im Laufe der Jahre habe ich an meiner Installation einiges repariert und gehackt. Leider gab es seit März 2009 kein neues Release mehr. Da ich hin und wieder gerne mit anderen Technologien spiele und [Wordpress](http://www.wordpress.org) viele Funktionen mitbringt, die ich bei dasBlog vermisse, habe ich mich für die Migration entschieden. In diesem Artikel beschreibe ich die Schritte zu einem Wordpress auf einem Windows Server 2008.

### Überblick

Der Umzug auf die neue Plattform umfasst mehrere Schritte. Zuerst muss der Server vorbereitet werden. Ist die neue Blog-Engine eingerichtet, müssen die Inhalte migriert werden. Zum Schluss wird die alte Engine abgeschaltet und der Server so eingerichtet, dass er Anfragen an die alte Engine an die neue weiterleitet.

### Wordpress installieren

Die Installation von Wordpress sollte relativ einfach sein, da es über den [Microsoft Web Platform Installer 2.0](http://www.microsoft.com/web/downloads/platform.aspx) verfügbar ist. Auf Maschinen mit IIS 7 kann es dabei jedoch Probleme geben, da das benötigte Windows-Update [KB980363](http://support.microsoft.com/?kbid=980363) den Installationsvorgang zum Hängen bringt. Das passiert nur, wenn das Update aus dem Web Platform Installer heraus gestartet wird. Holt es euch also von der [Microsoft-Downloadseite](http://www.microsoft.com/downloads/details.aspx?FamilyID=14769AB6-C741-4598-BF32-5FC568D92159&displaylang=ru&displaylang=en) und installiert den Hotfix vorab. Vor Wordpress muss außerdem [PHP](http://www.php.net/) auf dem Server installiert werden. Neben der [Anleitung](http://php.net/manual/en/install.windows.iis7.php) zur Konfiguration von PHP unter IIS 7 gibt es von Ruslan Yakushev ein sehr gutes [Tutorial](http://learn.iis.net/page.aspx/246/using-fastcgi-to-host-php-applications-on-iis-7/) zum Einrichten von FastCGI unter Windows Server 2008.

### Von dasBlog zu Wordpress migrieren

Ursprünglich wollte ich die Inhalte mit [BlogML](http://blogml.codeplex.com/) von dasBlog zu Wordpress migrieren. Stattdessen fand ich [dasBLogML](http://code.msdn.microsoft.com/DasBlogML), eine einfache grafische Oberfläche für das originale BlogML. Zuerst lädt man die Inhalte des alten Blogs auf den lokalen Rechner herunter.

![dasBlogML](/assets/img/blog/2010/09/snaghtml65fd53.png)

Für den Import der BlogML-Daten folgt ihr am besten dem [Artikel](http://casadevega.com/index.php/2010/02/01/importing-blogml-to-wordpress/) von Edgardo Vega. Um mögliche Probleme beim Import zu vermeiden, beachtet auch den [Tipp](http://www.schrankmonster.de/2009/09/22/dasblog-to-wordpress-migration/) von Daniel Kirstenpfad, alle Vorkommen von &amp;nbsp; in der XML-Datei zu ersetzen. Mit dem Plug-in [BLogML Importer](http://wordpress.org/extend/plugins/blogml-importer/) lässt sich die exportierte XML-Datei schließlich importieren.

![Import BlogML](/assets/img/blog/2010/09/snaghtml75a89f1.png)

### dasBlog umleiten

Im letzten Schritt musste ich die Anfragen vom alten auf das neue Blog umleiten. Dabei gibt es einiges zu bedenken: Alle Binärdateien werden weiterhin vom alten Blog referenziert. Man kann es also nicht einfach abschalten. Außerdem sind viele Einträge von verschiedenen Stellen im Web verlinkt.

Meine Lösung ist ein IIS-Modul in Managed Code auf Basis der ASP.NET-Erweiterungs-APIs. Zuerst habe ich mir das Schema der Permalinks bzw. URIs angesehen, das ich für das alte Blog gewählt hatte

``` text
http://www.blog.old/yyyy/mm/dd/articletitle.aspx
```

und das für das neue

``` text
http://www.blog.new/yyyy/mm/dd/article-title/
```

Das HTTP-Modul muss also mehrere Schritte ausführen: die Domains ersetzen, die technologiespezifische Information in Form der Dateierweiterung *.aspx* entfernen (die laut Tim Berners-Lees [Artikel](http://www.w3.org/Provider/Style/URI.html) über coole URIs ohnehin keine gute Praxis ist) und schließlich einige Bindestriche einfügen. Letzteres ist zwar eine nahezu unlösbare Aufgabe, es gibt aber einen einfachen Workaround. Mit dem Permalink-Schema, das ich in Wordpress gewählt habe, werden alle Artikel eines Tages aufgelistet, wenn man den Titel in der URI weglässt. Das Modul schreibt die angefragte URI also um in

``` text
http://www.blog.new/yyyy/mm/dd/
```

und sendet sie in der Response mit dem HTTP-Statuscode 301 (moved permanently) gemäß [RFC 2616](http://www.w3.org/Protocols/rfc2616/rfc2616-sec10.html) zurück:

> *“The requested resource has been assigned a new permanent URI and any future references to this resource SHOULD use one of the returned URIs. Clients with link editing capabilities ought to automatically re-link references to the Request-URI to one or more of the new references returned by the server, where possible. This response is cacheable unless indicated otherwise.*
>
> *The new permanent URI SHOULD be given by the Location field in the response. Unless the request method was HEAD, the entity of the response SHOULD contain a short hypertext note with a hyperlink to the new URI(s).“*

Weitere URIs, die verarbeitet werden müssen, haben die Form

``` text
http://www.blog.old/CategoryView,category,categoryname.aspx
```

Auch das ist relativ einfach, da Wordpress die Kategorie in dieser Form erwartet:

``` text
http://www.blog.new/category/categoryname/
```

Schließlich sieht die Auswahl über den Kalender in dasBlog so aus

``` text
http://www.blog.old/default,date,yyyy-mm-dd.aspx
```

und muss umgewandelt werden in

``` text
HttpApplication application = (HttpApplication)sender;
HttpContext context = application.Context;

context.Response.StatusCode = 301;
context.Response.RedirectLocation = GetRedirectLocation(context.Request);
context.Response.Cache.SetCacheability(HttpCacheability.Public);

if (!context.Request.Equals("HEAD"))
{
    ...
}
```

Für die Zieladressen verwende ich eine Reihe von *Regex*-Objekten, die die wichtigsten URI-Typen abdecken.

``` text
Regex singleUriPattern
  = new Regex("http://" + OLD_DOMAIN
  + "/[0-9]{4}/[0-9]{2}/[0-9]{2}/([\w-_\%+]+)*.aspx");
Regex categoryUriPattern
  = new Regex("http://" + OLD_DOMAIN
  + "/CategoryView,category,([\w-_\%+]+)*.aspx");
Regex dateUriPattern
  = new Regex("http://" + OLD_DOMAIN
  + "/default,date,[0-9]{4}-[0-9]{2}-[0-9]{2}.aspx");
```

Jetzt kann alles außer den Inhalten aus der alten dasBlog-Installation gelöscht werden. Damit auch Anfragen aufgefangen werden, die das Modul nicht abdeckt, wird die benutzerdefinierte Fehlerseite für den Statuscode 404 auf die entsprechende URI des neuen Blogs gesetzt.

Nachdem das Modul (im bin-Ordner der dasBlog-Installation) bereitgestellt ist, muss es in der *web.config* eingetragen werden. Dazu fügt man es einfach im Abschnitt *httpModules* hinzu.

``` text
<httpModules>
  <add name="UriRedirector" type="RedirectModule" />
</httpModules>
```

![Edit Custom Error Page Dialog](/assets/img/blog/2010/09/snaghtml5a5773f1.png)

Läuft der Application Pool im Classic-Modus, gelten die benutzerdefinierten Fehlerseiten nicht für ASP.NET-Inhalte. Fügt daher den Abschnitt *customError* in die *web.config* ein. Nun werden alle Anfragen, die keine Inhalte des alten Blogs betreffen oder nicht vom Modul umgeleitet werden, vom neuen Wordpress-Blog abgefangen.

``` text
<customErrors mode="On">
     <error statusCode="404" redirect="http://www.blog.new/404/" />
</customErrors>
```

### Fazit

Die Inhalte der alten dasBlog-Instanz erscheinen nun im neuen Wordpress-Blog, die wichtigsten Links auf die alten dasBlog-Seiten sind durch die URI-Umleitung abgedeckt, und der Rest wird ebenfalls vom Wordpress-Blog aufgefangen. Bei Bedarf könnt ihr das Modul um weitere reguläre Ausdrücke erweitern (z. B. für *CommentView.aspx* oder andere dasBlog-Seiten).
