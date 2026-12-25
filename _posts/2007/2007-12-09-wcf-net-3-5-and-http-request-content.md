---
title: "WCF, .NET 3.5 und der Inhalt von HTTP-Requests"
date: 2007-12-09 08:22:53
tags: [".net"]
description: "Das neue Web Programming Model der WCF und das .NET Framework bringen einige sehr nützliche Funktionen mit, etwa die Attribute WebGet und WebInvoke sowie die Möglichkeit, direkt …"
---

Das neue [Web Programming Model der WCF](http://msdn2.microsoft.com/en-us/library/bb412169(VS.90).aspx) und das .NET Framework bringen einige sehr nützliche Funktionen mit, etwa die Attribute *WebGet* und *WebInvoke* sowie die Möglichkeit, direkt mit HTTP-Requests zu arbeiten. Aber wie greift man in diesen Methoden auf den HTTP-Request zu? Der Umgang mit HTTP-Requests und -Responses über den Namespace *System.Net* ist recht einfach. Schauen wir uns also an, wie man einen einfachen HTTP-Request sendet und empfängt:

``` text
HttpWebRequest request = (HttpWebRequest)HttpWebRequest.Create(myUrl);byte[] a_dataBytes = Encoding.UTF8.GetBytes(data);
request.ContentType = "application/x-www-form-urlencoded";
request.ContentLength = a_dataBytes.Length;

Stream requestStream = request.GetRequestStream();
requestStream.Write(a_dataBytes, 0, a_dataBytes.Length);
WebResponse response = request.GetResponse(); StreamReader responseReader = new StreamReader(response.GetResponseStream(), Encoding.UTF8); var content = responseReader.ReadToEnd();
```

Nun wollen wir innerhalb einer Operation mit der folgenden Signatur auf den HTTP-Kontext zugreifen:

``` text
[OperationContract]
[WebInvoke(Method = "PUT", UriTemplate = "{uri}")]
bool Put(string uri);
```

Mit der Klasse *WebOperationContext* ist der Zugriff auf den Kontext des eingehenden Requests ganz einfach.

``` text
IncomingWebRequestContext context =
WebOperationContext.Current.IncomingRequest;

var length = context.ContentLength;
var type = context.ContentType;
var headers = context.Headers;
```

Da die Dokumentation wenig Beispielcode enthält und die ORCAS-Samples das Thema noch nicht abdecken, musste ich selbst herausfinden, wie man an den Inhalt des eingehenden Requests kommt. Nach Stunden mit MSN Search, Google und der MSDN Library habe ich schließlich etwas ausprobiert. In einigen allgemeinen Beispielen wird entweder eine *Message* oder ein *Stream* als einziger Parameter an die Operation übergeben. Also habe ich den Contract wie folgt geändert:

``` text
[OperationContract]
[WebInvoke(Method = "PUT", UriTemplate = "{uri}")]
bool Put(string uri, Stream stream);
```

Den Inhalt zu lesen ist dann einfach:

``` text
var reader = new StreamReader(stream);string content = reader.ReadToEnd();
```

Diese Lösung hat allerdings einen großen Nachteil: Ruft man *foo.svc* im Browser auf, erscheint ein Fehler mit der Meldung "*For request in operation Post to be a stream the operation must have a single parameter whose type is Stream.".* Auch der Aufruf von foo.svc?wsdl endet mit einer Exception in der WSDL-Export-Erweiterung.
