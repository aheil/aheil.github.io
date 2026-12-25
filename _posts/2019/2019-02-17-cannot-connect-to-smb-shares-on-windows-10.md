---
title: "Keine Verbindung zu SMB-Freigaben unter Windows 10"
date: 2019-02-17 19:05:05
tags: ["windows", "knowledge base", "network"]
description: "Kürzlich habe ich einen neuen Rechner mit Windows 10 eingerichtet. Nach acht Jahren mit ausschließlich Apple-Geräten wollte ich endlich wieder Anschluss an die PC- und …"
---

Kürzlich habe ich einen neuen Rechner mit Windows 10 eingerichtet. Nach acht Jahren mit ausschließlich Apple-Geräten wollte ich endlich wieder Anschluss an die PC- und Windows-Welt finden.

Ein, zwei Tage lang versuchte ich, meinen Laptop mit meinem NAS zu Hause zu verbinden. Ich prüfte Firewalls, Zugangsdaten, Servereinstellungen, Benutzernamen und Netzwerk, doppelt, dreifach, vierfach. Ich probierte fast jede Permutation aus. Schließlich gab ich auf.

Das eigentliche Problem war, dass Windows 10 bei der Verbindung zu einer SMB-Freigabe ([Server Message Block Protocol](https://docs.microsoft.com/en-us/windows/desktop/fileio/microsoft-smb-protocol-and-cifs-protocol-overview)) auf meinem Server überhaupt keine Rückmeldung gab. Alle Verbindungsversuche endeten in einem stillen Fehlschlag. Aus Sicht der User Experience ist das ein Verstoß gegen die [Konversationsmaximen von Grice](https://www.sas.upenn.edu/~haroldfs/dravling/grice.html). Windows 10 entscheidet sich einfach, aus dem Gespräch auszusteigen.

In einem allerletzten Versuch probierte ich, ein Netzlaufwerk zu verbinden. Nachdem ich immer wieder die Zugangsdaten eingegeben hatte, zeigte Windows 10 endlich zum allerersten Mal eine brauchbare Fehlermeldung.

![](/assets/img/blog/2019/02/01_error_when_connecting.png)

*Fehler beim Verbinden mit SMB1-Freigaben unter Windows 10*

"*This shares requires the obsolete SMB1 protocol...*" ist eine Information, mit der man etwas anfangen kann.

SMB1 zu aktivieren, ist recht einfach. Geht zu **Turn Windows Features on or off** und scrollt zu **SMB 1.0/CIFS File Sharing Support**. Aktiviert dort **SMB 1.0/CIFS Client**, um die Unterstützung für SMB1 einzuschalten.

![](/assets/img/blog/2019/02/02-CIFS10-Client-Support.png)

*SMB-1.0/CIFS-Unterstützung unter Windows 10*

Danach funktioniert unter Windows 10 auch wieder die Verbindung zu Servern, die (nur) SMB1 anbieten.
