---
title: "WordPress: Internal Server Error 500 bei hochgeladenen Bildern"
date: 2012-08-12 09:06:43
tags: ["troubleshooting", "wordpress"]
description: "Nach dem Upgrade von WordPress auf Version 3.4.1 auf meinem Windows Server 2008 stieß ich auf ein recht merkwürdiges Verhalten. Bilder, die ich über Add New Post mit dem …"
---

Nach dem Upgrade von [WordPress](http://www.wordpress.org) auf Version 3.4.1 auf meinem Windows Server 2008 stieß ich auf ein recht merkwürdiges Verhalten. Bilder, die ich über *Add New Post* mit dem *Multi-File-Uploader* hochlud, wurden nicht mehr angezeigt, weder im Editor noch im Beitrag selbst.

![Add New Post Editor](/assets/img/blog/2012/08/add_new_post.png)

Ist der Artikel fertig, endet das Blog mit einem Internal Server Error 500. Alle von WordPress erzeugten Thumbnails lassen sich dagegen problemlos abrufen.

![500 - Internal Server Error Message](/assets/img/blog/2012/08/error500.png)

Schließlich begann ich, das Problem zu untersuchen, und grub mich dabei ziemlich tief bis ans Blech von Windows hinunter, mit einem recht überraschenden Ergebnis. In diesem Artikel versuche ich, einen Überblick über das Problem zu geben, zu erklären, warum es unter Windows auftritt, und zu zeigen, wie man es mit fast nur einem Klick löst.

Zu diesem Thema gibt es ziemlich viele Blogeinträge und Antworten auf [stackoverflow](http://www.stackoverflow.com) mit mehr oder weniger nützlichen Schritten. Wer nur die schnelle Antwort sucht und nicht verstehen muss, was dieses Problem verursacht, bitte sehr:

Ändert die Rechte des **Standard-Temp-Ordners des Systems** (*C:\Windows\temp*), indem ihr dem Benutzer **IIS_IUSRS Rechte gewährt**, und wahrscheinlich seid ihr fertig.

![Temp Properties](/assets/img/blog/2012/08/rights.png)

Der Bild-Upload von WordPress nutzt die Standardfunktionen von PHP und den in der *php.ini* angegebenen temporären Upload-Ordner. [Standardmäßig](http://www.php.net/upload-tmp-dir) verwendet PHP für das ursprüngliche Bild das temporäre Verzeichnis des Systems (z. B. *c:\windows\temp*).

![php.ini File Uploads Settings](/assets/img/blog/2012/08/file_uploads.png)

Die Verwendung des Temp-Ordners des Systems ist letztlich die Ursache des hier beschriebenen Problems. Beim Hochladen in den Temp-Ordner wird die Datei zum ersten Mal auf dem System angelegt. Folglich erbt sie die Sicherheitseinstellungen dieses Ordners. Danach wird die Originaldatei in den Zielordner kopiert, z. B. *\wp-content\uploads\2012\08.* Hier werden aus der Originaldatei alle Thumbnails erzeugt. Da sie im Zielordner angelegt werden, erben sie dessen Sicherheitseinstellungen, sodass für Originaldatei und Thumbnails zwei verschiedene Berechtigungen gelten. Das erklärt, warum man nur für die Originaldatei einen Fehler mit Code 500 erhält, während sich alle Thumbnails problemlos abrufen lassen.

Liegen im Zielordner bereits Bilder, die einen Fehler 500 verursachen, könnt ihr die eigentlichen Rechte des Ordners *wp-content* erneut anwenden, was das Problem wahrscheinlich behebt.

Hilft es nicht, die Berechtigungen des Temp-Ordners zu ändern, prüft in der *php.ini*, ob im Abschnitt für Datei-Uploads ein anderer Upload-Ordner angegeben ist. Bedenkt, dass PHP den Temp-Ordner des Systems auch als Ausweichlösung für Uploads verwendet, falls es keine Zugriffsrechte auf den in der *php.ini* angegebenen Ordner hat.

Wer es als Sicherheitsrisiko betrachtet, *IIS_IUSRS* Zugriff auf den Standard-Temp-Ordner des Systems zu gewähren, möchte vielleicht ohnehin einen anderen Upload-Ordner angeben.
