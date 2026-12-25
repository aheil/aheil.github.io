---
title: "GPG-Absturz unter Yosemite beheben"
date: 2014-12-31 07:26:55
tags: ["security", "mac", "pgp"]
description: "Seit dem Upgrade auf Yosemite macht GPGMail auf meinem Mac Ärger. Klicke ich auf New Mail, stürzt Mail einfach ab. Viel tun kann ich nicht, und ich hätte fast aufgegeben. Die Logs …"
---

Seit dem Upgrade auf Yosemite macht GPGMail auf meinem Mac Ärger. Klicke ich auf *New Mail*, stürzt Mail einfach ab.

![GPG New Mail](/assets/img/blog/2014/12/gpg_new_mail.png)Viel tun kann ich nicht, und ich hätte fast aufgegeben. Die Logs helfen auch nicht viel weiter.

``` text
Crashed Thread:        0  Dispatch queue: com.apple.main-thread

Exception Type:        EXC_CRASH (SIGABRT)
Exception Codes:       0x0000000000000000, 0x0000000000000000

Application Specific Information:
*** Terminating app due to uncaught exception 'NSUnknownKeyException', reason: '[<HeadersEditor 0x7fb0b6584680> valueForUndefinedKey:]: this class is not key value coding-compliant for the key _composeHeaderView.'
abort() called
terminating with uncaught exception of type NSException
```

Es gibt aber diesen [einen Thread im GPG-Supportforum](http://support.gpgtools.org/discussions/beta-feedback/53-mail-crashes-when-trying-to-create-a-new-message-with-gpgmail-25b1-783b-installed), in dem jemand genau dasselbe Problem hatte und der Support auf eine Beta der GPG-Tools für Yosemite hinwies. Gerade rechtzeitig ist die [GPG Suite Beta 4](https://releases.gpgtools.org/GPG%20Suite%20-%202014.12-b4.dmg) erschienen, und sie funktioniert wunderbar.

![GPG Suite Beta 4 working](/assets/img/blog/2014/12/gpg_yosemite.png)Wer den öffentlichen Schlüssel sucht, findet ihn [hier](https://pgp.mit.edu/pks/lookup?search=dr+andreas+heil&op=index).
