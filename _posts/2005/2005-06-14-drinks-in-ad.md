---
title: "Drinks im AD"
date: 2005-06-14 08:50:53
tags: ["windows", "web"]
description: "Heute habe ich den Tipp bekommen, einen genaueren Blick in das AD zu werfen. Überraschenderweise fand ich den folgenden Eintrag im Active Directory Schema …"
---

Heute habe ich den Tipp bekommen, einen genaueren Blick in das AD zu werfen. Überraschenderweise fand ich den folgenden Eintrag im [Active Directory Schema](http://msdn.microsoft.com/en-us/library/ms675651):

![drink Attribute](/assets/img/blog/2005/06/drink.png)

Klingt nach einem Scherz, oder? Wer in den [RFC 1274](http://www.ietf.org/rfc/rfc1274.txt) schaut, suche nach Abschnitt 9.3.5. Dort findet man

``` text
9.3.5. Favourite Drink
```

The Favourite Drink attribute type specifies the favourite drink of<br /> an object (or person).

``` text
favouriteDrink ATTRIBUTE
WITH ATTRIBUTE-SYNTAX
caseIgnoreStringSyntax
(SIZE (1 .. ub-favourite-drink))
::= {pilotAttributeType 5}
```

Scheint also überhaupt kein Scherz zu sein...
