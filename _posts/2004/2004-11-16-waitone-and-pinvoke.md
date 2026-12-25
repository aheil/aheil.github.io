---
title: "WaitOne und PInvoke"
date: 2004-11-16 01:49:03
tags: [".net", "c#"]
description: "Leider gibt es keine Möglichkeit, eine .NET-Desktop-Anwendung einfach auf ein System mit dem Compact Framework zu kopieren. Das Compact Framework unterstützt nur eine Teilmenge …"
---

Leider gibt es keine Möglichkeit, eine .NET-Desktop-Anwendung einfach auf ein System mit dem Compact Framework zu kopieren. Das Compact Framework unterstützt nur eine Teilmenge der .NET-Bibliothek.

Zwei typische Probleme bei der Migration einer Multithreading-Anwendung auf das Compact Framework lassen sich wie folgt lösen:

Das erste Problem tritt bei der Verwendung der *Sleep*-Methode von Threads auf.

``` text
System.TimeSpan yield = new System.TimeSpan(10);
System.Threading.Thread.Sleep(yield);
```

Das Compact Framework unterstützt keine Signatur, die TimeSpan als Parameter akzeptiert. Wandelt man den Wert einfach in einen Integer mit den Millisekunden um, ist das Problem gelöst.

``` text
System.TimeSpan ts = new System.TimeSpan(10);
int yield = ts.Milliseconds;
System.Threading.Thread.Sleep(yield);
```

Komplizierter ist die Verwendung der *WaitOne*-Methode. *WaitOne* bietet im Compact Framework nur eine Signatur ohne Parameter an. Eine einfache Lösung ist der folgende PInvoke:

``` text
[System.Runtime.InteropServices.DllImport("CoreDll.dll")]
private extern static Int32 WaitForSingleObject(System.IntPtr Handle,System.Int32 Wait);
```

Damit lassen sich Aufrufe wie dieser

``` text
foo.WaitOne((int)((bar - System.DateTime.Now.Ticks), false);
```

durch die folgenden Zeilen ersetzen, um dasselbe Ergebnis zu erzielen:

``` text
System.IntPtr hProcess = foo.Handle;
System.Int32 wait = (int)((bar - System.DateTime.Now.Ticks));
WaitForSingleObject(hProcess, wait);
```
