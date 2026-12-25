---
title: "Kampf mit Qt Creator bei der Entwicklung für SailfishOS"
date: 2014-07-10 13:50:40
tags: ["coding", "qml", "sailfishos", "troubleshooting"]
description: "Prolog Seit einigen Tagen liefere ich mir eine epische Schlacht mit Qt Creator. Eine Schlacht, die ich gerade verliere. Kürzlich habe ich angefangen, eine SailfishOS-App zu …"
---

## Prolog

Seit einigen Tagen liefere ich mir eine epische Schlacht mit Qt Creator. Eine Schlacht, die ich gerade verliere. Kürzlich habe ich angefangen, eine [SailfishOS-App](https://sailfishos.org/) zu entwickeln, ein Freizeitprojekt, das mich in den Wahnsinn treibt. Fairerweise muss man sagen, dass SailfishOS verglichen mit anderen Plattformen noch in einem recht frühen Stadium ist. Das SDK und die Toolchain einschließlich Qt Creator, VirtualBox-Integration sowie Build- und Deploy-Prozess funktionieren aber schon wunderbar. Und das von Haus aus, selbst für jemanden wie mich, der von Visual Studio, Eclipse und entsprechenden Plattformen verwöhnt ist, die es seit einem Jahrzehnt und länger gibt.

Die Dokumentation hat allerdings einige Lücken. Als Entwickler weiß ich selbst, wie schwer es ist, eine gute Dokumentation bereitzustellen. Daher ein Lob für alles, was es schon gibt. Trotzdem verbringe ich 95 % der Zeit damit, die dunkelsten Ecken des Internets nach Informationen zu durchwühlen. Ich muss meine Komfortzone verlassen, was gut ist. Ich lerne beim Herumgraben viel, was noch besser ist. Aber ich bekomme mein Projekt nicht aus den Startblöcken, und das ist schlecht.

## Teh Facts

Nach den verfügbaren Tutorials versuchte ich, einen [SailfishOS-Dialog](https://sailfishos.org/sailfish-silica/qml-sailfishsilica-dialog.html) mit zwei Textfeldern zu erstellen:

``` text
import QtQuick 2.0
import Sailfish.Silica 1.0

Dialog {
    id: addDeviceDialog
    property string deviceName
    property string deviceIdentifier 

    anchors.fill: parent

    DialogHeader {
        title: qsTr("Add a Device")
    }

    TextField {
        id: deviceNameField
        placeholderText: qsTr("Device Name")
    }

    TextField {
        id: deviceIdentifierField
        placeholderText: qsTr("Device ID")
    }

    onDone: {
        if (result == DialogResult.Accepted) {
            deviceName = deviceNameField.text
            deviceIdentifier = deviceIdentifierField.text
        }
    }
}
```

Qt Creator antwortet jedoch mit

> Could not resolve the prototype 'TextBaseItem' of 'TextBase'. (M301)

Das Problem tritt sowohl bei *TextField* als auch bei *TextArea* auf.

![M301](/assets/img/blog/2014/07/TextField.png)

Beseitigen kann ich es, indem ich Folgendes hinzufüge:

``` text
import QtQuick.Controls 1.0
```

Dann antwortet Qt Creator aber mit

> Qml module not found

Die Module scheinen installiert und die Pfade gesetzt zu sein. Wahrscheinlich übersehe ich hier etwas oder gehe völlig falsch mit der IDE um.

![QtQuick.Controls 1.0](/assets/img/blog/2014/07/QtQuickControls.png)Ich werde weitergraben und mich an die SailfishOS-Mailingliste wenden. Hoffentlich finde ich dort Hilfe und kann diesen Artikel bald aktualisieren.

**\[Update, 13.07.2014\]**

Auf der Mailingliste kam [fast sofort eine Antwort auf meine Anfrage](https://lists.sailfishos.org/pipermail/devel/2014-July/004713.html). Man kann dieses Problem komplett ignorieren, Qt Creator führt Build und Deployment trotzdem problemlos aus. In meinem Fall gab es noch ein weiteres Problem: Ich hatte vergessen, die Eigenschaft width des Textfelds zu setzen. Danach war das Textfeld in der installierten App zu sehen.
