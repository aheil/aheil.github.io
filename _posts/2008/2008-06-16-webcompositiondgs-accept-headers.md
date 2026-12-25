---
title: "Accept-Header in WebComposition/DGS"
date: 2008-06-16 19:01:11
tags: ["webcomposition", "web engineering"]
description: "Heute haben wir WebComposition/DGS so erweitert, dass der HTTP-Accept-Header gemäß RFC 2616 unterstützt wird."
---

Heute haben wir [WebComposition/DGS](http://www.webcomposition.net/dgs) so erweitert, dass der HTTP-Accept-Header gemäß [RFC 2616](http://www.ietf.org/rfc/rfc2616.txt) unterstützt wird.

![WebComposition/DGS supports Accept Headers](/assets/img/blog/2008/06/image_21.png)

Erhält WebComposition/DGS einen HTTP-Request per GET, antwortet es nun entsprechend dem im Request angegebenen Accept-Header.
