---
title: "Podlove-Cronjobs in WordPress-Docker-Containern reparieren"
date: 2019-08-12 23:40:10
tags: ["troubleshooting", "ansible", "hack-the-planet", "wordpress", "podlove"]
description: "Als wir die erste Folge unseres Podcasts veröffentlichten, stieß ich auf einige Probleme mit WordPress. Vorab: Wir verwenden den Podlove Publisher und damit WordPress, um unseren …"
---

Als wir die erste Folge unseres Podcasts veröffentlichten, stieß ich auf einige Probleme mit WordPress.

Vorab: Wir verwenden den [Podlove Publisher](https://podlove.org/) und damit WordPress, um unseren Podcast zu hosten.

Leider gab es ein Problem mit den nötigen Cronjobs. Die Podlove WP Cron Diagnostics zeigten, dass nichts eingerichtet war.

**PHP Constant**<br /> `ALTERNATE_WP_CRON: not definde`<br /> `DISABLE_WP_CRON: not defined`

Dadurch schlug jeder Versuch fehl, laufende Cronjobs zu erreichen. Nach einer Google-Suche fand ich [hier einen hilfreichen Hinweis](https://wp-mix.com/wordpress-cron-not-working/). Man muss lediglich

`define('ALTERNATE_WP_CRON', true);`

in die Datei `wp-config.php` eintragen.

Und hier beginnt der Spaß. Ich verwende den offiziellen Docker-Container von WordPress und Ansible, um ihn auf meinen Servern zu deployen. Man braucht also einen Weg, diese Zeile mit einem Ansible-Skript in eine wp-config.php auf dem Server einzutragen... Ich denke, ihr versteht. Vor einigen Jahren hätte man sich einfach auf dem Server angemeldet, die Zeile in der Datei geändert und vielleicht den Webserver neu gestartet.

Heute ist alles schwieriger. Zuerst probiere ich so etwas von Hand aus. Dazu (und um die Änderungen auf dem Server zu überprüfen) öffne ich eine Bash im laufenden WordPress-Container

`docker exec -i -t {containerId} /bin/bash`

nur um festzustellen, dass in diesem Container weder *vim* noch *vi* verfügbar ist. Auch *less* funktionierte nicht. Immerhin konnte ich die Datei mit *more* lesen.

Wieder suchte ich nach Hinweisen und fand einen [großartigen Tipp auf Stackoverflow](https://stackoverflow.com/questions/45560659/wordpress-wp-config-php-doesnt-update-in-dockers):

> You can make use of the `WORDPRESS_CONFIG_EXTRA` environment variable to define any other config values in the `wp-config.php` file.<br />

Mit dieser Umgebungsvariablen kann man buchstäblich alles in die Datei `wp-config.php` des fertigen WordPress-Images eintragen, ohne an eigenen Containern und so weiter herumzubasteln.

``` text
environment:      
  WORDPRESS_DB_HOST: db:1234
 WORDPRESS_DB_USER: wp
 WORDPRESS_DB_PASSWORD: topsecret
 WORDPRESS_CONFIG_EXTRA: |
   define('ALTERNATE_WP_CRON', true);
    define( 'DISABLE_WP_CRON', true );
```

Schaut ihr nun in eure wp-config.php, solltet ihr folgende Zeile sehen:

``` text
// WORDPRESS_CONFIG_EXTRA
 define('ALTERNATE_WP_CRON', true);
 define( 'DISABLE_WP_CRON', true );
```

Und auch die Diagnose im Podlove-Plug-in sollte jetzt bessere Neuigkeiten melden:

![](/assets/img/blog/2019/08/image-4.png)
