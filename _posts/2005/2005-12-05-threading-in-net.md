---
title: "Threading in .NET"
date: 2005-12-05 09:14:58
tags: [".net"]
description: "Wer Probleme hat, GUI-Elemente in .NET zu aktualisieren, weil sie nicht vom gerade laufenden Thread erzeugt wurden, kann Folgendes versuchen …"
---

Wer Probleme hat, GUI-Elemente in .NET zu aktualisieren, weil sie nicht vom gerade laufenden Thread erzeugt wurden, kann Folgendes versuchen:

``` text
delegate void onSensorChangeParameterDelegate(int index, int sensorValue);
void kit_OnSensorChange(int index, int sensorValue)
{
    if (InvokeRequired)
    {
        BeginInvoke(new onSensorChangeParameterDelegate(kit_OnSensorChange), new object[] { index, sensorValue });
        return;
    }
    txtInfo.Text = String.Format("Index={0}, Value={1}", index, sensorValue);
}
```

Die Methode wird so an den GUI-Thread übergeben, in dem *txtInfo* ein *TextField* ist, und dort ausgeführt. Jon hat einen großartigen [Artikel über Threading in .NET](http://www.yoda.arachsys.com/csharp/threads/winforms.shtml) geschrieben und darüber, wie man es macht.
