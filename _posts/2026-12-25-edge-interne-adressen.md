---
title: Microsoft Edge und interne Adressen unter macOS
tags: ["macos", "edge"]
description: "Wenn Microsoft Edge auf dem Mac keine internen Adressen mehr öffnet" 
---

## tl;dr

Wenn Edge den Zugriff auf interne Seiten verweigert, hilft es, die Datei com.apple.networkextension.plist, in der macOS unter anderem die Freigaben für Local Network speichert, in Recovery durch eine korrigierte Version zu ersetzen.

## Hintergrund

Microsoft Edge (Version 159) öffnete unter macOS 26.7.3 plötzlich keine internen Adressen mehr, also zum Beispiel Dienste, die im eigenen Netz unter `192.168.x.x` laufen.

macOS regelt den Zugriff auf Geräte im eigenen Netz pro App. Die Einstellung dazu findet sich unter *System Settings → Privacy & Security → Local Network*. Gespeichert werden die Freigaben in der Datei `/Library/Preferences/com.apple.networkextension.plist`.

Ein Blick in diese Datei zeigt das Problem auf meinem Rechner: Edge ist dort nicht einmal, sondern gleich achtmal eingetragen. Ein Eintrag gehört zur installierten App unter `/Applications`, die sieben anderen verweisen auf temporäre Kopien von Edge, die längst nicht mehr existieren:

```
/private/var/folders/.../com.microsoft.edgemac.code_sign_clone/code_sign_clone.77uFSF/Microsoft Edge.app.bundle/...
```
Die Einträge widersprachen sich außerdem. Bei vier von ihnen war der Zugriff erlaubt, bei den anderen vier gesperrt (`DenyMulticast` stand auf `true`), darunter ausgerechnet der Eintrag der installierten App. In der korrigierten Datei steht `DenyMulticast` bei allen acht Einträgen auf `false`.

Sämtliche Versuche, das Problem unter macOS zu lösen, sind mehr oder weniger kläglich gescheitert. 

## Lösung

Die Lösung bestand letztendlich darin, eine korrigierte Version der `com.apple.networkextension.plist` einzuspielen.

Bevor es losgeht:

- It works on my machine. 
- Apple unterstützt das Bearbeiten der Datei nicht, und es gibt keine Garantie, dass Edge danach wieder funktioniert. Im laufenden Betrieb lässt sich hier auch nichts mit sudo-Rechten machen. 
- Je nachdem, von wann die korrigierte Kopie stammt, gehen alle späteren Änderungen an den Einstellungen für *Local Network*, *VPN* oder *Network Filter* verloren.
- Backups anlegen und aufheben, bis Edge wieder funktioniert.
- Diese Anleitung am besten auf dem Handy oder an einem zweiten Rechner öffnen - die Befehle abfotografieren, da der Mac zwischendurch in *Recovery* läuft. Obviously, aber alles schon gesehen.

### Vorbereitung: Korrigierte Datei erzeugen

Dieser Schritt läuft noch im normal gestarteten macOS. Das Skript liest die Originaldatei, setzt `DenyMulticast` bei allen Einträgen von Edge auf `false` und speichert das Ergebnis daneben als `.tmp`-Datei. Das Original bleibt unverändert.

Benötigt wird `python3`. Fehlt es, lässt es sich mit `xcode-select --install` nachinstallieren.

```bash
sudo python3 - <<'EOF'
import plistlib

SRC = "/Library/Preferences/com.apple.networkextension.plist"
APP = "com.microsoft.edgemac"

with open(SRC, "rb") as f:
    data = plistlib.load(f)

objects = data["$objects"]
found = changed = 0

for obj in objects:
    if not isinstance(obj, dict) or "DenyMulticast" not in obj:
        continue
    ref = obj.get("SigningIdentifier")
    if isinstance(ref, plistlib.UID) and objects[ref.data] == APP:
        found += 1
        if obj["DenyMulticast"]:
            obj["DenyMulticast"] = False
            changed += 1

print(f"{found} Einträge gefunden, {changed} korrigiert")

if changed:
    with open(SRC + ".tmp", "wb") as f:
        plistlib.dump(data, f, fmt=plistlib.FMT_BINARY)
    print("Gespeichert:", SRC + ".tmp")
EOF
```

Bei mir waren es acht Einträge, vier davon mussten korrigiert werden. Meldet das Skript `0 korrigiert`, wird keine Datei angelegt. Dann liegt das Problem woanders, und die folgenden Schritte helfen nicht weiter.

### 1. Recovery starten

- **Apple Silicon:** Mac ausschalten, den *Power Button* gedrückt halten, bis „Loading startup options“ erscheint, dann *Options → Continue* wählen.
- **Intel:** Neu starten und dabei `Cmd+R` gedrückt halten.

### 2. Festplatte entsperren und Terminal öffnen

*Disk Utility* öffnen, das Volume „Data“ oder „Macintosh HD - Data“ auswählen und, falls angeboten, auf *Mount* klicken. Das Passwort eingeben und *Disk Utility* wieder beenden.

Anschließend in der Menüleiste *Utilities → Terminal* wählen.

### 3. Dateien finden

```bash
ls /Volumes/*/Library/Preferences/com.apple.networkextension.plist*
```

Nun sollten das Original und die eben erzeugte Datei mit der Endung `.tmp` zu sehen sein. Fehlt die `.tmp`-Datei, hier abbrechen.

### 4. In den Ordner wechseln

Dazu den Volume-Namen aus Schritt 3 verwenden. Heißt das Volume „Data“:

```bash
cd "/Volumes/Data/Library/Preferences"
```

Heißt es „Macintosh HD - Data“:

```bash
cd "/Volumes/Macintosh HD - Data/Library/Preferences"
```

### 5. Korrigierte Datei einspielen und neu starten

Zuerst ein Backup der Datei anlegen, die gleich überschrieben wird.

```bash
cp -p com.apple.networkextension.plist com.apple.networkextension.plist.backup-$(date +%Y%m%d-%H%M%S)
```

Nun die eigentliche Wiederherstellung:

```bash
cp com.apple.networkextension.plist.tmp com.apple.networkextension.plist
```

Falls gefragt wird, ob die Datei überschrieben werden soll, mit `y` bestätigen. **Nur wenn `cp` keinen Fehler meldet, neu starten**:

```bash
reboot
```

### 6. Testen

Betroffene URLs aus dem internen Netz in Edge öffnen.

### Rückgängig machen

Die Schritte 1, 2 und 4 wiederholen und dann Folgendes ausführen:

```bash
cp com.apple.networkextension.plist.backup-HIERSTEHTDASDATUM com.apple.networkextension.plist
reboot
```

### Fazit 

Die Lösung hat bei mir funktioniert.  Weshalb Edge achtmal eingetragen war, einmal als installierte App und siebenmal als nicht mehr vorhandene temporäre Kopie ist bisher nicht geklärt. Vier Einträge waren gesperrt, darunter der der installierten App. Daran hat auch nichts geändert, dass in der UI der Zugriff deaktiviert und aktiviert wurde. Die UI hat sich also nicht auf die eigentlichen Einträge durchgeschlagen.
In der eingespielten _.tmp_ stand _DenyMulticast_ bei allen acht auf _false_. Die aktive Datei hat diese Werte jetzt auch, der Fix ist also übernommen.