---
title: "Der ultimative Medien-Hack für Windows Server 2003"
date: 2009-02-28 17:33:11
tags: ["hacks", "how-to", "windows"]
description: "Wer seinen Windows Server 2003 als Streaming-Server für die Xbox 360 verwenden will, bekommt möglicherweise Ärger. Eine Weile hatte ich eine recht ausgefeilte Lösung: Windows XP …"
---

Wer seinen Windows Server 2003 als Streaming-Server für die Xbox 360 verwenden will, bekommt möglicherweise Ärger. Eine Weile hatte ich eine recht ausgefeilte Lösung: Windows XP Media Center in einem Virtual Server auf meinem Windows Server 2003. Das war nicht die Wunschlösung, und da Windows Media Center und der Media Center Extender der Xbox 360 Probleme beim Streamen von h.264-kodierten Filmen haben, musste ich etwas tiefer graben.

Bevor ihr weitermacht, beachtet bitte den folgenden Hinweis:

> The following is given under a “works on my machine” premise. The proposed approach is based on my very personal attempts and comes a”as is”. If you try to attempt the following steps, you do it on your own risk. It is not supported by Microsoft, and hey, in case you brick your box don’t expect any support from Microsoft. Don’t blame it to me either as you did it on your own risk, but let me know as it could be fun, tough.

Es gibt mehrere Möglichkeiten, Medien für die Xbox 360 freizugeben. Am einfachsten schaut man auf <http://www.xbox.com/pcsetup/> nach. Nach der Auswahl des Betriebssystems wird man zur besten Methode geführt. Pech nur, wenn man mit einem Windows Server 2003 arbeitet. Nicht unterstützt, heißt es dann.

Am einfachsten gibt man Medien über den Windows Media Player 11 frei. Windows Server 2003 bringt den Windows Media Player 10 mit. Wie wir wissen, steckt im Kern des Windows Server 2003 aber irgendwie Windows XP, es muss also eine Möglichkeit geben, den WMP 11 auf dem Windows Server 2003 zu installieren. Googelt man danach, findet man ein Dutzend Hacks und Workarounds, von denen die meisten nicht funktionieren. Kürzlich hat ~~[dieser Typ](http://camie.dyndns.org/) namens C:Amie einen [genialen Hack](http://camie.dyndns.org/technical/wmp11-server2003/) veröffentlicht~~ [C:Amie einen neuen Link bereitgestellt](http://www.c-amie.co.uk/technical/wmp11-server2003/), mit dem sich der Windows Media Player 11 auf dem Windows Server 2003 installieren lässt. Wer Zeit hat, arbeitet ihn durch, wer es eilig hat, macht es so:

1.  Stellt sicher, dass der Rechner alle Patches hat und Service Pack 2 installiert ist.
2.  Ladet das [Installationsprogramm für den Windows Media Player 11](http://download.microsoft.com/download/0/9/5/0953E553-3BB6-44B1-8973-106F1B7E5049/wmp11-windowsxp-x86-enu.exe) für Windows XP herunter.
3.  Ladet den [automatischen Installer](http://camie.dyndns.org/qlink/?id=63) von C:Amies Website herunter.
4.  Startet den automatischen Installer und entpackt ihn in einen beliebigen Ordner auf eurem Windows Server 2003.
5.  Kopiert die zuvor heruntergeladene *wmp11-windowsxp-x86-enu.exe* in dasselbe Verzeichnis.
6.  Wechselt in den Ordner und startet die Datei *INSTALL.CMD*.
7.  Folgt den Anweisungen auf dem Bildschirm.![INSTALLER.CMD](/assets/img/blog/2009/02/image4.png)Das Skript legt auf dem Laufwerk C: einen temporären Ordner namens *C:wmp11* an. Dort müsst ihr den Kompatibilitätsmodus zweier Dateien auf Windows XP umstellen. Öffnet *C:wmp11update1.* und klickt mit rechts auf die Datei *update.exe*. Wählt den Reiter *Compatibility* und aktiviert den *Compatibility mode* für *Windows XP.* Macht dasselbe mit der *update.exe* in *c:wmp11update2.*<br /> ![update.exe Properties Dialog](/assets/img/blog/2009/02/image_10.png)
8.  Geht nun zurück zur Eingabeaufforderung, drückt eine Taste und wartet einfach ab.
9.  Nach einiger Zeit startet der Software-Updater, und nach noch etwas mehr Zeit erscheint der Dialog *UPnP for Windows Server 2003*.![UPnP for Windows Server 2003](/assets/img/blog/2009/02/image_9.png)<br /> Aktiviert *Universal Plug and Play*, klickt auf *Next* und dann auf *Finish.*
10. Wenn alles gut gegangen ist, habt ihr jetzt den Windows Media Player 11 auf einem Windows Server 2003. Hurra.![Everything OK](/assets/img/blog/2009/02/image_15.png)

Aber ihr erinnert euch, dass wir h.264-kodierte Dateien auf unsere Xbox 360 streamen wollen, oder? Die gute Nachricht: Windows 7 wird h.264 nativ unterstützen. Die schlechte: Wir arbeiten gerade mit einem Windows Server 2003. Mit etwas Arbeit können wir aber auch unserem Windows Server 2003 den Umgang mit h.264-kodierten .mp4-Dateien beibringen. Wir müssen nur einige Codecs installieren und ein paar Registry-Hacks anwenden.

1.  Der Einfachheit halber habe ich das [K-Lite Mega Codec Pack](http://www.codecguide.com/download_mega.htm) genommen. Mega statt Standard, weil Dirty Harry eine .44 und keine .375 benutzt. Das dürfte als Grund genügen.
2.  Wählt bei der Installation *Profile 2*. Das ist das Standardprofil ohne die Player (wir wollen ja ohnehin streamen). Ihr könnt gerne mit anderen Profilen und eigenen Einstellungen experimentieren.![K-Lite Mega Codec Pack Setup Dialog](/assets/img/blog/2009/02/image_16.png)
3.  Vergesst beim Schritt *Select Additional Task* nicht, nach unten zu scrollen und *Make thumbnail generation possible for the following types* zu aktivieren. Dadurch werden Miniaturansichten im Windows Explorer und im Windows Media Player 11 erzeugt.<br /> ![K-Lite Mega Code Pack Setup Dialog - Additional Tasks](/assets/img/blog/2009/02/image_13.png)

An diesem Punkt kann euer Windows Media Player h.264-kodierte Dateien abspielen, der Server aber immer noch keine .mp4-Dateien freigeben. Sie tauchen in den vom Media Player überwachten Ordnern erst auf, wenn wir die Registry anpassen.

Auf meinem Kreuzzug bin ich auf zwei Registry-Patches gestoßen. Sie scheinen nicht bei allen funktioniert zu haben, allerdings hatte es niemand mit Windows Server 2003 versucht. Bei mir hat es geklappt, nachdem ich<br /> beide installiert hatte.

1.  Ladet den ersten Registry-Patch herunter, benennt ihn in .reg um und installiert ihn.
2.  Ladet den zweiten Registry-Patch herunter, benennt ihn in .reg um und installiert ihn.
3.  Startet neu, damit die Änderungen an der Registry wirksam werden.

Jetzt kann unser Windows Server 2003 h.264-kodierte Mediendateien streamen. Durch die Patches nimmt der Windows Media Player 11 nun alle .mp4- und .m4a-Dateien in den überwachten Ordnern auf. Die zu streamenden Ordner hinzuzufügen ist einfach.

1.  Öffnet *Libary /Add to Library…*![Windows Media Player 11 - Library Menu](/assets/img/blog/2009/02/image_18.png)
2.  Fügt alle Ordner hinzu, die auf die Xbox 360 gestreamt werden sollen. Die Medientypen werden automatisch sortiert, Filme, Musik und Bilder erscheinen also in den entsprechenden Reitern der NXE.![Add to Library Dialog](/assets/img/blog/2009/02/image_20.png)
3.  In seltenen Fällen (und ich weiß, wovon ich rede, da ich diesen seltenen Fall hatte) tauchen die mp4-Dateien nicht in den Filmordnern auf. Wählt dann *Library / Other* und prüft, ob die Dateien dort angezeigt werden.![Windows Media Player 11 - Other Media](/assets/img/blog/2009/02/image_22.png)Wenn ihr alle Dateien hier findet, ist mit eurer Medienbibliothek etwas gewaltig schiefgelaufen. Keine Panik, es gibt einen einfachen Workaround (nebenbei: Falls ihr bereits Medien freigebt, beendet die Freigabe, sonst funktioniert das Folgende nicht). Öffnet *C:Documents and Settings\[YouProfileName\]Local SettingsApplication DataMicrosoft* und löscht den Ordner *Media Player*. Damit wird die gesamte Medienbibliothek dieses Rechners gelöscht. Beginnt wieder bei 1., und alles sollte nun im grünen Bereich sein.![Media Player Library ](/assets/img/blog/2009/02/image_24.png)

Jetzt, da alles schön sortiert, indexiert und überwacht ist, können wir unsere Medien für die Xbox 360 freigeben.

1.  Schaltet die Xbox 360 ein. Kein Scherz, die Freigabe lässt sich nicht aktivieren, wenn die 360 in diesem Moment nicht läuft.
2.  Öffnet *Library / Media Sharing…*![Media Sharing](/assets/img/blog/2009/02/image_151.png)
3.  Jetzt ist es ganz einfach: a) *Share my media to* aktivieren, b) die Xbox 360 auswählen, c) auf *Allow* klicken![Media Sharing Dialog](/assets/img/blog/2009/02/image_26.png)
4.  Vergesst schließlich nicht die Schaltfläche *Customize*, die einen Dialog für die Feinabstimmung öffnet (welche Medientypen, welche Bewertungen usw. freigegeben werden)

Geht nun zu eurer Xbox 360 und genießt eure h.264-gestreamten Medien.

Für ein paar Punkte habe ich noch keine Lösung gefunden.

1.  Die Registry-Hacks decken .mkv-Dateien nicht ab. Außerdem könnte man beide Hacks zu einem zusammenfassen. Dafür hatte ich schlicht noch keine Zeit.
2.  Die 360 zeigt für h.264-kodierte Dateien keine Miniaturansichten an. Ich bin nicht sicher, ob das an der NXE oder am Media Player liegt. Das wäre eine weitere Untersuchung wert.
3.  Die 360 zeigt die Länge der Mediendatei nicht an. Bei .avi-Dateien tut sie es, vielleicht erledigt sich das also, sobald 2. geklärt ist.
