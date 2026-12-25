---
title: "Bei einem dockerisierten MySQL anmelden"
date: 2019-07-20 20:51:53
tags: ["quick tips", "docker"]
description: "Ab und zu muss ich mich bei einer MySQL-Instanz in einem Container anmelden. Und wenn es so weit ist, habe ich natürlich völlig vergessen, wie das geht. Folglich sollte ich es …"
---

Ab und zu muss ich mich bei einer MySQL-Instanz in einem Container anmelden. Und wenn es so weit ist, habe ich natürlich völlig vergessen, wie das geht. Folglich sollte ich es aufschreiben. Bitte sehr:

## Mit Bash in den laufenden Container

``` text
docker exec -t -i <container_id> /bin/bash
```

Normalerweise sollte das Ergebnis etwa so aussehen:

``` text
root@localhost:~# docker exec -t -i 365a8a95c335 /bin/bash
root@365a8a95c335:/#
```

## Bei MySQL anmelden

``` text
mysql -u “<useranme>” -p
```

Auch hier sollte es ähnlich aussehen wie folgt:

``` text
root@365a8a95c335:/# mysql -u "wpuser" -p
Enter password:
Welcome to the MySQL monitor.  Commands end with ; or \g. 
Your MySQL connection id is 146
Server version: 5.7.24 MySQL Community Server (GPL)

Copyright (c) 2000, 2018, Oracle and/or its affiliates. All rights reserved

Oracle is a registered trademark of Oracle Corporation and/or its affiliates. Other names may be trademarks of their respective owners

Type 'help;' or '\h' for help. Type '\c' to clear the current input statement

mysql>
```

Jetzt solltet ihr mit MySQL tun können, was immer ihr wollt.
