---
title: "Fehler TF30224: Das erste Projekt auf dem TFS 2010 ist das schwerste"
date: 2010-01-21 00:16:56
tags: ["troubleshooting"]
description: "Beim Einrichten des Microsoft Team Foundation Server 2010 Beta 2 kann man auf ein nicht offensichtliches Problem mit Benutzerrechten stoßen. Der Fehler sieht so aus …"
---

Beim Einrichten des Microsoft Team Foundation Server 2010 Beta 2 kann man auf ein nicht offensichtliches Problem mit Benutzerrechten stoßen. Der Fehler sieht so aus:

![New Project TFS Error TF30224](/assets/img/blog/2010/01/image_2.webp)

Betrachtet wird eine TFS-Installation auf einer einzelnen Maschine mit SQL Server Reporting und Analysis Services sowie SharePoint Services, die während der TFS-Installation eingerichtet wurden.

Die vollständige Fehlerbeschreibung lautet:

***Error**<br /> TF30224: Failed to retrieve projects from the report server. Please check that the SQL Server Reporting Services Web and Windows services are running and you have sufficient privileges for creating a project.*

***Explanation**<br /> The Project Creation Wizard encountered a problem while creating reports on the SQL Server Reporting Services on http://coruscant/ReportServer/ReportService2005.asmx. The reason for the failure cannot be determined at this time. Because the operation failed, the wizard was not able to finish creating the SQL Server Reporting Services site.*

***User Action**<br /> Contact the administrator for the SQL Server Reporting Services on http://coruscant/ReportServer/ReportService2005.asmx to confirm that the SQL Server Reporting Services server is running and you have sufficient privileges to create a project . Your user account on SQL Server Reporting Services must have Content Manager permission to create a new project. Also, you might find additional helpful information in the project creation log. The log shows each action taken by the wizard at the time of the failure and may include additional details about the error.*

Auf gut Glück könnte man nun alle Rechte für SQL Server, SharePoint-Sites, SQL Server Reporting Services usw. prüfen. Pat Ramadass liefert den [richtigen Hinweis](http://patramadass.emediait.com/weblog/2008/08/tf30224-failed-to-retrieve-projects-from-the-report-server.html), der noch von der vorigen TFS-Version stammt.

Sucht gar nicht erst nach dem *Reporting Service Configuration Manager.* Geht direkt auf *http://localhost/Reports/* (mit Administratorrechten am TFS-Server angemeldet). Dort öffnet sich die Seite der *SQL Server Reporting Services*. Wählt die Seite *Properties* und klickt auf *New Role Assignment.*

![SQL Server Repoting Services - Home](/assets/img/blog/2010/01/image_5.png)

Fügt nun genau den Benutzer (oder die Gruppe) hinzu, mit dem ihr das TFS-Teamprojekt anlegen wolltet. Wählt mindestens *Content Manager* und bestätigt mit OK.

![SQL Server Reporting Services - New Role Assignment](/assets/img/blog/2010/01/image_9888a81a-4d3d-4361-a033-d60fad2f4021.png)

Geht zurück an euren lokalen Rechner und versucht noch einmal, das TFS-Teamprojekt anzulegen. Der Benutzer sollte jetzt ausreichende Rechte haben.
