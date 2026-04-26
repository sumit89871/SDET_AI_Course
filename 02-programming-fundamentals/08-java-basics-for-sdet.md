# Java Basics for SDET

## What it is

A light but interview-useful Java summary for SDET roles.

## Why it matters

Many existing automation frameworks and interview rounds still use Java, especially Selenium, TestNG, and REST Assured stacks.

## How it works

### Syntax basics

Java is statically typed, so you declare the type explicitly.

```java
int statusCode = 200;
String message = "Success";
boolean isValid = true;
```

Unlike Python, Java usually requires a class and a `main` method to run a small program.

```java
public class Demo {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

### OOP basics

- class -> blueprint
- object -> instance
- constructor -> runs when object is created
- interface -> contract of methods
- abstract class -> partial implementation plus shared behavior

Small constructor example:

```java
class User {
    String name;

    User(String name) {
        this.name = name;
    }
}
```

### Collections

- `List` -> ordered values
- `Set` -> unique values
- `Map` -> key-value storage
- `Queue` -> first-in-first-out style processing

Example:

```java
List<String> tests = new ArrayList<>();
tests.add("login");
tests.add("search");
```

### Exception handling

```java
try {
    int value = Integer.parseInt("abc");
} catch (NumberFormatException e) {
    System.out.println("Bad number");
}
```

This is Java's way of safely handling runtime problems instead of letting the program fail without explanation.

### Generics

Generics let you define the type stored in a collection.

```java
List<String> users = new ArrayList<>();
```

That means this list should store strings, not random mixed types.

### Streams basics

Streams help process collections more declaratively.

```java
users.stream().filter(name -> name.startsWith("A")).toList();
```

You do not need deep stream mastery now. You only need to recognize what stream code is doing at a high level.

## How I use it

I use Java knowledge mainly for:
- reading legacy automation frameworks
- handling Java interview rounds
- understanding Selenium and REST Assured codebases

## Small examples

```java
Map<String, Integer> statusCounts = new HashMap<>();
statusCounts.put("passed", 10);
statusCounts.put("failed", 2);
```

```java
Set<String> browsers = new HashSet<>();
browsers.add("chrome");
browsers.add("chrome");
System.out.println(browsers);
```

## Quick practice

1. Write one line each to declare a `String`, `int`, and `boolean`.
2. Explain the difference between `List` and `Set`.
3. Explain the difference between interface and abstract class.
4. Explain why Java still appears in many Selenium and REST Assured projects.
5. Explain what generics solve in a collection like `List<String>`.

## Common mistakes

- Confusing interface and abstract class
- Forgetting Java is strongly typed
- Memorizing syntax without understanding the design idea
- Mixing Python thinking directly into Java syntax

## Where used in SDET/AI

- Selenium frameworks
- REST Assured projects
- interview coding rounds

