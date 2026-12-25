---
title: "Automatisches Aufräumen des eigenen Twitter-Fußabdrucks"
date: 2019-09-01 11:52:32
tags: ["automation", "ansible", "personal devops", "docker", "docker-compose"]
description: "Wie wir in unserem Podcast besprochen haben, arbeite ich daran, meinen Fußabdruck in den sozialen Medien zu verkleinern. Ich nutze Twitter zwar viel zur Kommunikation, es ist aber …"
---

Wie wir [in unserem Podcast besprochen haben](https://podcast.hack-the-planet.tv/2019/08/30/episode-3/), arbeite ich daran, meinen Fußabdruck in den sozialen Medien zu verkleinern. Ich nutze Twitter zwar viel zur Kommunikation, es ist aber fast unmöglich, in meinem Twitter-Feed etwas wiederzufinden, wenn ich danach suche.

Ich wurde auf [Amnesia](https://github.com/jmathai/amnesia) hingewiesen, ein kleines Python-Skript, das über die Twitter-API alte Tweets und Likes löscht. Ziel ist es, dieses Aufräumen so automatisiert wie möglich laufen zu lassen.

## Aufbau

Der Aufbau ist relativ einfach:

1.  Einen Docker-Container verwenden, in dem das Skript liegt
2.  Das Skript täglich ausführen
3.  Den Container automatisch mit Ansible deployen

## Das Repository

Statt das Repository lokal zu klonen und alle Dateien von Hand in den Deployment-Prozess aufzunehmen, klonen wir es direkt, sodass der Container es verwenden kann. Dabei gibt es zwei Varianten:

1.  Wir könnten das Repository direkt in den Container klonen. Das hinterlässt auf dem Host nur minimale Spuren, erfordert aber Git im Container.
2.  Wir klonen das Repository in das Dateisystem des Hosts und binden es im Container ein.

Der zweite Aspekt ist die Quelle des Repositorys. Klont man direkt von GitHub, erscheint es bequem, den ursprünglichen Master zu verwenden. So hätte man immer eine aktuelle Version des Skripts. Der Nachteil: Man bekommt wahrscheinlich nicht mit, wenn (inkompatible) Änderungen oder Schadcode in das Repository gelangen.

Um das zu vermeiden, habe ich einen Fork von <https://github.com/jmathai/amnesia> erstellt und verwende für das Deployment stattdessen das geforkte und geprüfte Repository unter <https://github.com/aheil/amnesia>.

## Die Twitter-API

Um das Amnesia-Skript zu nutzen, müsst ihr euch für ein Twitter-Entwicklerkonto registrieren.

Das kann 10 bis 15 Minuten dauern, da Twitter einen Verifizierungs- und Prüfprozess eingeführt hat. Wer den Weg für private Zwecke oder Hobbyentwickler wählt, landet aber wahrscheinlich in einer automatisierten Registrierung.

![](/assets/img/blog/2019/09/twitter001.png)

Ist man registriert und auf der [Entwicklerseite von Twitter](https://developer.twitter.com) angemeldet, findet man auf der Detailseite der App unter **Keys and tokens** die Informationen, die später für das Amnesia-Skript nötig sind.

![](/assets/img/blog/2019/09/twitter002.png)

Wahrscheinlich müsst ihr einmal auf **Generate** klicken, um ein gültiges *access token* und *access token secret* für eure App zu bekommen.

## Das Skript zeitgesteuert ausführen

[Julien Dubreuil zeigt](https://juliendubreuil.fr/blog/devops/creating-docker-container-to-execute-jobs-to-other-containers/), wie man Docker-Container mit crontab verwaltet. Das dort beschriebene Muster lässt sich relativ einfach an unsere Bedürfnisse anpassen.

### Crontab

Zuerst erzeugen wir eine **crontab**-Datei:

``` text
* * 1 * * python /var/amnesia/amnesia.py >> /var/log/cron/cron.log 2>&1
```

Achtet darauf, dass die Datei mit einem Zeilenumbruch (LF) endet ([wie von POSIX gefordert](https://pubs.opengroup.org/onlinepubs/9699919799.2018edition/basedefs/V1_chap03.html#tag_03_195)). Sonst weigert sich *cron* womöglich, eure crontab-Datei zu verarbeiten.

Der Eintrag bewirkt, dass das Amnesia-Skript einmal täglich ausgeführt wird. Dabei werden alle Logeinträge in *cron.log* geschrieben.

### run-crond.sh

Als zweite Datei brauchen wir ein Shell-Skript *run-crond.sh*, das später im Container ausgeführt wird.

``` text
#!/bin/sh
crond -L /var/log/cron/cron.log "$@" && tail -f /var/log/cron/cron.log
```

*-L* sorgt dafür, dass *crond* in die angegebene Datei protokolliert, *\$@* reicht zusätzliche Parameter an das Skript weiter (auch wenn wir derzeit keine verwenden), und mit tail verfolgen wir die Logdatei, damit im Container-Log etwas zu sehen ist.

## Das Docker-Image

Für das Amnesia-Skript erstellen wir ein Docker-Image. Dazu müssen wir das Image vorbereiten, die [Einrichtungsschritte des Skripts](https://github.com/jmathai/amnesia/blob/master/Readme.md) umsetzen und die zuvor definierten *cron*-Jobs einrichten.

Mein erster (wahrscheinlich nicht perfekter) Entwurf des Dockerfiles sieht derzeit so aus:

``` text
FROM alpine
RUN apk --no-cache add bash python2 py-virtualenv
RUN virtualenv venv
RUN source venv/bin/activate
COPY repo/requirements.txt /requirements.txt
RUN pip install -r /requirements.txt
COPY crontab /tmp/crontab
RUN cat /tmp/crontab >> /etc/crontabs/root
COPY run-crond.sh /run-crond.sh
RUN chmod -v +x /run-crond.sh
RUN mkdir -p /var/log/cron && touch /var/log/cron/cron.log
CMD ["/run-crond.sh"]
```

Zuerst installieren wir die nötigen Pakete ([python2](https://pkgs.alpinelinux.org/package/edge/main/x86/python2) und [virtualenv](https://pkgs.alpinelinux.org/package/edge/main/x86/py-virtualenv)) und gehen die Einrichtungsschritte des Amnesia-Skripts durch. Vor *pip install* kopiere ich die Datei *requirements.txt*, damit sie im Container verfügbar ist. Danach sind alle Voraussetzungen für das Skript installiert. Um das Skript selbst muss man sich nicht kümmern, da es vom oben definierten *cron*-Job ausgeführt wird.

Ähnlich wie die requirements.txt kopiere ich unsere crontab-Datei, um sie an die vorhandene crontab-Datei anzuhängen. Auch das zuvor beschriebene Skript kopiere ich und mache es ausführbar.

Nachdem Ordner und Dateien für die Logs angelegt sind, kann das Skript über den Befehl *CMD* gestartet werden.

Vielleicht gibt es bessere Wege, den Container einzurichten. Ich habe mich aber für einen recht geradlinigen Ansatz entschieden, um schnell einen ersten funktionierenden Entwurf zu haben.

Schon jetzt könntet ihr den Container bauen und starten, wenn ihr das Amnesia-Repository in einen Ordner namens *repo* klont.

## Die Secrets

Bevor wir die Deployment-Skripte erstellen, müssen wir uns um die Schlüssel und Secrets von Twitter kümmern. Ich würde nicht empfehlen, sie im Klartext in Konfigurationsdateien zu schreiben. Da wir Ansible für das Deployment verwenden, können wir die sensiblen Informationen auf unserem lokalen System mit [Ansible Vault](https://docs.ansible.com/ansible/latest/user_guide/vault.html) verschlüsseln. Beim automatisierten Deployment werden die Schlüssel dann auf dem Zielsystem entschlüsselt.

Das Ergebnis sieht etwa so aus:

``` text
> MacBook:$ ansible-vault encrypt_string h5fk43556jgGdfER4
> !vault |
>    $ANSIBLE_VAULT;1.1;AES256
>    54675433456436790545679876544567776u76535654563421000
>    38633933326565663731356524267653367632467654987654554
>    43072352520500023523523875275002035273528375235 
```

Das macht ihr mit consumer_key, consumer_secret, access_token und access_token_secret und tragt es in die entsprechenden Ansible-Dateien ein.

``` text
consumer_key: !vault |
    $ANSIBLE_VAULT;1.1;AES256
    54675433456436790545679876544567776u76535654563421000
    38633933326565663731356524267653367632467654987654554
    43072352520500023523523875275002035273528375235 
```

Diese Schlüssel verwenden wir später in den Ansible-Tasks, z. B. beim Ersetzen von Zeilen im Konfigurationsskript:

{% raw %}
``` text
   line: "    'consumer_key': '{{ consumer_key }}',"
```
{% endraw %}

Als ich mit Ansible anfing, brauchte ich eine ganze Weile, um herauszufinden, wie man die verschlüsselten Daten speichert. Am einfachsten ist es aber, die verschlüsselte Zeichenkette mit allen Leerzeichen direkt in die Konfigurationsdateien zu kopieren.

## Automatisiertes Deployment

Als letzter Schritt bleibt das Ansible-Skript. Für Ansible-Rollen verwende ich das [empfohlene Verzeichnislayout](https://docs.ansible.com/ansible/latest/user_guide/playbooks_best_practices.html#directory-layout). Alle bisher erzeugten Dateien liegen daher in einem Ordner namens *files*. Die Variablen mit den verschlüsselten Secrets liegen in einer Datei *main.yml* im Ordner *defaults*, während die main.yml mit dem Skript, das wir jetzt erstellen, in einem Ordner namens *tasks* liegt.

Die Gesamtstruktur des Projekts sieht so aus:

![](/assets/img/blog/2019/09/workspace_layout.png)

## Das Ansible-Skript

Meist beginne ich damit, die nötigen Verzeichnisse auf dem Server anzulegen:

{% raw %}
``` text
---

- name: Make sure install directory is present 
  file:
    path: "{{ amnesia_install_dir }}"
    state: directory
  tags:
  - amnesia
```
{% endraw %}

Das hier verwendete Verzeichnis ist als Variable in der main.yml im Ordner *defaults* gespeichert, wie oben gezeigt. Jede Rolle auf dem Server bekommt normalerweise ihr eigenes Verzeichnis, in dem ich alle hochgeladenen Daten ablege.

``` text
amnesia_install_dir: /opt/amnesia
```

Sehr wichtig: Alles in diesem Ordner wird von den Skripten überschrieben und automatisch deployt oder erzeugt. Dort sollte man also keine persistenten Daten ablegen. Falls es welche gibt, verwende ich einen anderen Ort auf dem Server. Für diese Rolle ist das aber nicht nötig.

{% raw %}
``` text
- name: Copy the required files
  copy:
    src: files/
    dest: "{{ amnesia_install_dir }}"
    force: yes
  tags: 
    - amnesia

- name: Clone amnesia repo
  git:
    # Master GitHub Rpo: https://github.com/jmathai/amnesia
    # We use our own fork instead to avoid breaking changes
    repo: https://github.com/aheil/amnesia 
    version: master
    dest: "{{ amnesia_install_dir }}/repo"
    clone: yes
    update: yes
    force: yes
  tags:
    - amnesia
```
{% endraw %}

Nun kopieren wir alles aus dem lokalen Verzeichnis *files* auf den Server. Deshalb liegt in diesem Verzeichnis auch eine *.dockerignore*. Alles, was auf dem Server im Kontext des Docker-Images nicht gebraucht wird, kann in dieser Datei ausgeschlossen werden. Das verkleinert das Image. Auch hier gibt es andere (und vielleicht bessere) Wege, für meinen Anwendungsfall hat das aber recht gut funktioniert.

Im zweiten Schritt wird das GitHub-Repository (ihr erinnert euch, das geforkte) auf den Server geklont, und zwar in einen Ordner namens *repo*. Deshalb wurde die Datei *requirements.txt* im Dockerfile von dort kopiert.

{% raw %}
``` text
- name:  Copy files remote to remote
  copy:
    src: "{{ amnesia_install_dir }}/repo/configs-sample.py"
    dest: "{{ amnesia_install_dir }}/repo/configs.py"
    remote_src: yes
  tags:
    - amnesia

#- name: turn on dry run
#  lineinfile:
#    path: "{{ amnesia_install_dir }}/repo/configs.py"
#    regex: "^\\s+'dry_run':"
#    line: "    'dry_run': True,"
#    state: present
#  tags:
#    - amnesia
```
{% endraw %}

Den Anweisungen von Amnesia folgend müssen wir die Datei *configs-sample.py* für die weitere Konfiguration kopieren. Danach kann man die Einstellungen in Ansible mit dem Task [lineinfile](https://docs.ansible.com/ansible/latest/modules/lineinfile_module.html) ändern.

In den nächsten Tasks schließen wir die Konfiguration ab, indem wir alle Secrets und die Aufbewahrungsdauer der Tweets setzen. Beim Ausführen des Skripts werden alle Secrets automatisch entschlüsselt und auf dem Server abgelegt.

{% raw %}
``` text
- name: set Twitter consumer_key 
  lineinfile: 
    path: "{{ amnesia_install_dir }}/repo/configs.py"
    regex: "^\\s+'consumer_key':"
    line: "    'consumer_key': '{{ consumer_key }}',"
    state: present
  tags:
    - amnesia

- name: set Twitter consumer_secret 
  lineinfile: 
    path: "{{ amnesia_install_dir }}/repo/configs.py"
    regex: "^\\s+'consumer_secret':"
    line: "    'consumer_secret': '{{ consumer_secret }}',"
    state: present
  tags:
    - amnesia

- name: set Twitter access_token 
  lineinfile: 
    path: "{{ amnesia_install_dir }}/repo/configs.py"
    regex: "^\\s+'access_token':"
    line: "    'access_token': '{{ access_token }}',"
    state: present
  tags:
    - amnesia

- name: set Twitter access_token_secret 
  lineinfile: 
    path: "{{ amnesia_install_dir }}/repo/configs.py"
    regex: "^\\s+'access_token_secret':"
    line: "    'access_token_secret': '{{ access_token_secret }}',"
    state: present
  tags:
    - amnesia

- name: set Twitter delete_after_days 
  lineinfile: 
    path: "{{ amnesia_install_dir }}/repo/configs.py"
    regex: "^\\s+'delete_after_days':"
    line: "    'delete_after_days': 7,"
    state: present
  tags:
    - amnesia
```
{% endraw %}

## Compose

Der allerletzte Task im Ansible-Skript erstellt und startet die Container.

{% raw %}
``` text
- name: Start container
  docker_service:
    project_src: "{{ amnesia_install_dir }}"
    build: yes
    remove_orphans: yes
    state: present
    restarted: yes
  register: output
  tags:    
    - amnesia
```
{% endraw %}

Damit das klappt, brauchen wir eine *docker-compose.yml* wie diese:

``` text
---version: '3'
services:
  amnesia:
    container_name: amnesia
    build: .    
    restart: always    
    volumes:    
    - ./repo:/var/amnesia
```

Damit alles oben Beschriebene funktioniert, müssen wir das Verzeichnis *repo* auf dem Host an */var/amnesia* binden, da dieser Pfad im Container mehrfach verwendet wird, um auf die Dateien zuzugreifen. Ihr könnt aber auch jede andere Aufteilung wählen.

Mit einem Ansible-Playbook und einer Hosts-Datei könnt ihr den Dienst nun so deployen:

``` text
ansible-playbook playbook.yml -i hosts  --tags amnesia
```

## Fazit

Container und Skript waren am Ende die Arbeit eines Abends. Einige Details musste ich recherchieren, konnte aber auf früheren Ansible-Projekten aufbauen.

Solange sich die Twitter-API nicht ändert (oder die Entwickler-Tokens widerrufen werden), ist das eine recht schöne Lösung, um meinen Twitter-Fußabdruck auf ein Minimum zu beschränken.

Docker und Ansible machen die Gesamtlösung nicht unerheblich komplexer. Ohne sie (d. h. wenn man das Skript direkt auf dem Host installiert und ausführt) ist das Amnesia-Skript in wenigen Minuten eingerichtet. Mit der hier vorgestellten Lösung lässt es sich dafür immer wieder auf jedem beliebigen Server (lokal, gehostet, virtuell usw.) deployen.
