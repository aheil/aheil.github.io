---
title: "Datenmigrationskit für die 60-GB-Festplatte der Xbox 360"
date: 2008-12-21 20:28:21
tags: ["troubleshooting", "how-to"]
description: "Wir haben gerade den Nachmittag damit verbracht, mit einem Freund, nennen wir ihn \"Der-ohne-Webpräsenz\", eine Xbox 360 auf eine 60-GB-Festplatte aufzurüsten. Bisher ohne Erfolg. …"
---

Wir haben gerade den Nachmittag damit verbracht, mit einem Freund, nennen wir ihn "Der-ohne-Webpräsenz", eine Xbox 360 auf eine 60-GB-Festplatte aufzurüsten. Bisher ohne Erfolg. Etwas frustriert habe ich angefangen zu recherchieren, um es zu verstehen. Einige Hintergrundinformationen könnten hilfreich sein.

Meine eigene Xbox 360 habe ich gerade auf 120 GB aufgerüstet. Das ging recht gut. Nach einem epischen Kampf mit der [Blisterverpackung](http://kotaku.com/5115223/sony-death-to-clamshell-packaging) erhielt ich als Belohnung drei wesentliche Teile: die Festplatte, ein seltsames Kabel und eine grüne CD/DVD. Ein Ende des Kabels an die Festplatte, das andere an die Rückseite der Xbox. Es passt nur auf eine Art, ist also ziemlich idiotensicher. Dann legt man die Disc ein.

![Data Migration Kit](/assets/img/blog/2008/12/120gb_2.png)

Die nächsten Schritte werden auf dem Bildschirm angezeigt. Man bestätigt die Übertragung, die je nach Datenmenge auf der alten Festplatte bei einer 20-GB-Platte bis zu 1 Stunde 30 Minuten dauern kann. Die Übertragung funktioniert nur in eine Richtung. Nach Abschluss wird die alte Platte gelöscht. Sie ist dann leer, nur noch mit der NXE (oder dem Dashboard, falls noch nicht aktualisiert). Keine Profile, keine Spielstände.

Die Übertragung scheint nur von einer kleineren auf eine größere Platte zu funktionieren. Das heißt

20GB –\> 60GB<br /> 20GB –\> 120GB<br /> 60GB –\> 120GB

Außerdem wurde mir gesagt, dass auch gleich große Festplatten unterstützt werden. Demnach könnte auch Folgendes funktionieren (nicht bestätigt):

20GB –\> 20GB<br /> 60GB –\> 60GB<br /> 120GB –\> 120GB

Mein Freund "Der-ohne-Webpräsenz" kaufte also das [60GB Live Starter Kit](http://www.amazon.com/Xbox-360-60GB-LIVE-Starter-Pack/dp/B001HHWFEY/ref=pd_bbs_1). Das ist ein recht faires Angebot mit einer 60-GB-Festplatte, einem Headset, drei Monaten Gold-Mitgliedschaft und einem Ethernet-Kabel. Er war noch nie live, die drei Monate Gold-Mitgliedschaft waren also ein Grund, dieses Kit zu kaufen, da er anfangen will, live zu spielen (verstanden? Live Starter Kit? Für alle, die mit Live starten wollen?). Außerdem bekommt er für den Kampf mit der Blisterverpackung eine deutlich größere Belohnung.

Nicht enthalten ist in diesem Paket ein Datenmigrationskit (also das seltsame Kabel und die CD/DVD). Er fragte mich daher, ob wir mein Kit verwenden könnten. Nach mehreren Versuchen stand fest: Ja, wir können mein Kit verwenden, es funktioniert aber nicht. Was ging schief? Alles war richtig angeschlossen, wir probierten verschiedene Reihenfolgen beim Anschließen aus und lasen uns durch jede Menge Support-Artikel.

Am einfachsten ist es, den Microsoft-Support zu kontaktieren und nach dem Datenmigrationskit zu fragen. Dazu folgt man einfach den Schritten in [diesem Support-Artikel](http://support.microsoft.com/default.aspx/kb/936860/?sd=xbox). Ein Datenmigrationskit von meiner 120-GB-Platte hatten wir ja schon, nur funktioniert es eben nicht.

Die Antwort scheint recht einfach zu sein: Als die 120-GB-Platte erschien, gab es noch keine 60-GB-Platte. Die Software unterstützt daher nur das Kopieren auf eine 120-GB-Platte. Offenbar ist das ein bekanntes Problem, und inzwischen hat Microsoft eine neuere Software veröffentlicht, die auch 60-GB-Platten unterstützt.

Das heißt, die Software beherrscht nur die folgenden Übertragungen:

20GB –\> 60GB<br /> 20GB –\> 120GB<br /> 60GB –\> 120GB

Mit etwas Pech erwischt man allerdings eine alte Version der Software. Mit einer neueren Version ist das überhaupt kein Problem. Woran erkennt man, welche Version man hat?

![Hard Disc Transfer Disc](/assets/img/blog/2008/12/image_22.webp)

Schaut auf die Nummer unten rechts auf der grünen CD/DVD aus dem Datenmigrationskit. Endet sie auf "–01"? Pech gehabt. Das ist die alte Version, die nur 120-GB-Platten unterstützt. Ruft den Microsoft-Support an und fragt nach einer neueren Version, oder fragt eure Freunde, ob jemand die neuere Version hat. Die richtige Disc solltet ihr nun erkennen können.

Ich persönlich würde empfehlen, erst im Freundeskreis nach der Disc und dem seltsamen Kabel zu fragen. Man braucht Kabel und Software nur ein einziges Mal, und beides für eine einzige Übertragung zu bestellen ist Verschwendung. Da es kein Zurück gibt, ist das Kabel nach der Übertragung zu nichts mehr zu gebrauchen, außer es an Freunde weiterzugeben.

Woher die Verwirrung kommt? Das 60GB Live Starter Kit enthält kein Kabel und keine Software, da es für Nutzer der Xbox 360 Arcade gedacht ist, die umsteigen wollen. Es könnte also "Xbox 360 Arcade 60GB Upgrade Kit" heißen, um alle nicht zu verwirren, die mit dem "Xbox 60GB Live Starter Kit" in Xbox Live einsteigen wollen.
