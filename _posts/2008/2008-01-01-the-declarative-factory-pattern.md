---
title: "Das Declarative-Factory-Pattern"
date: 2008-01-01 11:33:33
tags: ["pattern", ".net", "software engineering"]
description: "Seit ich 1999 zum ersten Mal \"Design Patterns. Elements of Reusable Object-Oriented Software\" der GoF gelesen habe, bin ich ein großer Fan von Patterns. Beim intensiven Einsatz …"
---

Seit ich 1999 zum ersten Mal "*Design Patterns. Elements of Reusable Object-Oriented Software"* der GoF gelesen habe, bin ich ein großer Fan von Patterns. Beim intensiven Einsatz von Factory-Patterns wie *Factory Method* oder *Abstract Factory* bin ich auf ein nützliches Pattern gekommen, das wir *Declarative Factory* nennen. Eine Declarative Factory basiert vor allem auf dem Attribut-Konstrukt des .NET Framework und erlaubt es, neue Klassen ganz ohne Aufwand um Factory-Fähigkeiten zu erweitern. Die Idee hinter dem Pattern ist, eine Anwendung mit neuen Konstrukten in Form von Erweiterungen auszubauen, ohne vorhandenen Code anzufassen. Das ist möglich, wenn die Erweiterungen von Container-Objekten bereitgestellt werden. Entscheidend sind dabei die neuen Elemente, die der eigene Code noch gar nicht kennt.

Das Pattern ähnelt stark einer Abstract Factory, allerdings muss man keine konkrete Factory-Klasse erstellen.<br /> Außerdem verleiht man einer neuen Klasse Factory-Fähigkeiten, indem man nur das passende Attribut hinzufügt.

![Declarative Factory Pattern](/assets/img/blog/2008/01/declarativefactory.png)

Schauen wir uns zuerst das eigentliche Container-Objekt an. Hier sagen wir dem Container-Objekt, dass es Factory-Fähigkeiten zum Erzeugen von *ConcretePrototype*-Instanzen bereitstellen soll. Der *FactoryContainer* kann eine beliebige Klasse unserer Anwendung sein, zum Beispiel eine Unterklasse von *ListViewItem* in einer WPF-basierten Anwendung.

``` text
[DeclarativeFactory(typeof(ConcretePrototype))]
public class FactoryContainer { ... }
```

Auch die Deklaration des ConcretePrototype ist unkompliziert. *IPrototype* ist die gemeinsame Schnittstelle aller Prototypen, die die *Declarative Factory* erzeugen kann. Wendet man das Pattern auf ein WPF-basiertes Objekt an, könnte das auch ein *DependencyObject* oder ein *FrameworkElement* sein. In diesem Fall könnte die DeclarativeFactory Factory-Fähigkeiten für die entsprechenden Typen bereitstellen.

``` text
public class ConcretePrototype : IPrototype
```

Das Attribut selbst sieht wie folgt aus:

![DeclarativeFactory Attribute](/assets/img/blog/2008/01/image.png)

Die Magie liegt nun darin, wie die Factory-Methode der *Declarative Factory* aufgerufen wird.

``` text
FactoryContainer container = new FactoryContainer();

DeclarativeFactoryAttribute[] a_attrib =
   (DeclarativeFactoryAttribute[]) container.GetType().GetCustomAttributes( typeof(DeclarativeFactoryAttribute), true);

IPrototype prototype = a_attrib[0].Create() as IPrototype;
```

Man löst einfach das Factory-Attribut auf und ruft die Factory-Methode auf. Ganz einfach, oder? Ein paar Dinge muss man bei diesem Pattern allerdings beachten. Zunächst ist es sinnlos, wenn man die Klasse, die man instanziieren will, bereits kennt. Es gibt also überhaupt keinen Grund, die *Declarative Factory* auf die Klasse selbst anzuwenden. In diesem Fall sollte man unbedingt bei gängigen Patterns wie der *Factory Method* bleiben. Will man sein Projekt aber erweiterbar machen und neue Typen über Container-Objekte bereitstellen, erweist sich dieses Pattern als sehr praktisch.

Der Beispielcode zu diesem Pattern steht unter der MS-PL.
