---
title: "Externe Anwendungen im MWPSK"
date: 2009-08-23 06:06:54
tags: ["quick tips", ".net"]
description: "Das My Web Page Starter Kit ist ein schlankes Content-Management-System, vollständig in ASP.NET 2.0 geschrieben. Es bringt viele Komponenten mit, die sich leicht anordnen und …"
---

Das [My Web Page Starter Kit](http://mywebpagesstarterkit.codeplex.com/) ist ein schlankes Content-Management-System, vollständig in ASP.NET 2.0 geschrieben. Es bringt viele Komponenten mit, die sich leicht anordnen und einrichten lassen. Allerdings scheint es keine Möglichkeit zu geben, externe Anwendungen in die Navigationsstruktur des MWPSK aufzunehmen.

Im folgenden Beispiel lernt ihr, wie ihr eine Anwendung mit der URI http://blog.example.org in eine Website mit MWPSK unter http://www.example.org einbindet.

Meldet euch an der Website an und wählt **Administration** / **Pages and Navigation**. Legt mit **New Page** eine neue Seite an.

![My Web Page Starer Kit - New Page](/assets/img/blog/2009/08/image_1a9679ed-5489-4286-8b70-c7361ee9c947.png)

Wählt einen virtuellen Pfad, z. B. **blog.** Damit könnt ihr eine neue URI in der Form http://www.example.org/blog.aspx verwenden.

Öffnet nun die Datei **global.asax** im Wurzelverzeichnis eurer MWPSK-Installation und fügt die folgende Methode hinzu.

``` text
void Application_BeginRequest(object sender, EventArgs e)
{
    if (HttpContext.Current.Request.Url.ToString().ToLower().Contains
         ("www.example.org/blog.aspx"))
    {
        HttpContext.Current.Response.Status = "301 Moved Permanently";
        HttpContext.Current.Response.AddHeader("Location",
            Request.Url.ToString().ToLower().Replace(
                "www.example.org/blog.aspx",
                "blog.example.org/"));
    }
}
```

Dadurch wird die URL des HTTP-Requests umgeschrieben und der Request an die externe Anwendung unter http://blog.example.org geschickt.
