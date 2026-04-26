# Driver Setup and First Script

## What it is

Before Selenium can automate anything, you need a small setup:
- Java installed
- a build tool like Maven
- Selenium dependency added to the project
- a browser installed
- test code that starts the session

For this module, the main setup direction is:
- Java
- Maven
- Selenium
- TestNG

## Why it matters

Many beginner errors happen before real automation starts:
- Java is not installed correctly
- Maven is not available
- Selenium dependency is missing
- browser version mismatch
- wrong setup assumptions
- script opens the page but closes too fast to understand anything

## How it works

At a beginner level, the setup idea is simple:
1. create a Java project
2. add Selenium dependency
3. import Selenium classes in code
4. start browser driver
5. open a page
6. perform actions
7. close the session

### Minimal Java example

```java
WebDriver driver = new ChromeDriver();
driver.manage().window().maximize();
driver.get("file:///C:/path/to/demo-page.html");

System.out.println("Page title: " + driver.getTitle());
System.out.println("Current URL: " + driver.getCurrentUrl());

driver.quit();
```

Common browser session actions:
- `driver.get(url)` -> opens a page
- `driver.manage().window().maximize()` -> makes the window larger
- `driver.navigate().back()` -> goes back
- `driver.navigate().forward()` -> goes forward
- `driver.navigate().refresh()` -> reloads the page
- `driver.getCurrentUrl()` -> reads current URL
- `driver.getTitle()` -> reads page title
- `driver.quit()` -> closes all browser windows in the session

### How to read Selenium code like a beginner

Many Selenium lines look long at first, but a simple rule helps:

- `driver` = your browser controller object
- the next method tells Selenium which area or action you want
- the last method usually performs the real action or gives the final object/value

Read code from left to right.

Examples:

```java
driver.get("https://example.com");
```

Meaning:
- use `driver`
- tell it to open a page

```java
driver.findElement(By.id("email")).sendKeys("user@test.com");
```

Meaning:
- use `driver`
- find one element by `id`
- type text into that element

```java
driver.switchTo().alert();
```

Meaning:
- use `driver`
- switch Selenium to another browser context
- that context is the alert

Simple memory rule:
- `driver.something()` -> driver does something directly
- `driver.findElement(...).something()` -> first get the element, then act on it
- `driver.switchTo().something()` -> first change context, then work inside that new context

### `close()` vs `quit()`

- `driver.close()` closes the current browser window
- `driver.quit()` closes the full WebDriver session

For beginners, `quit()` is usually safer at the end of the script.

### A first real interaction

```java
WebDriver driver = new ChromeDriver();
driver.get("https://example.com");

WebElement heading = driver.findElement(By.tagName("h1"));
System.out.println(heading.getText());

driver.quit();
```

## How I use it

I start with a tiny script first:
- open browser
- open one page
- locate one element
- print one value

If that works, then I add clicks, typing, waits, and validations.

## Small examples

### Example 1: Read page title

```java
System.out.println(driver.getTitle());
```

Use this to check whether navigation worked.

### Example 2: Read current URL

```java
System.out.println(driver.getCurrentUrl());
```

Use this to confirm redirects or page changes.

## Quick practice

1. What is the minimum setup needed before Selenium can run in Java?
2. What does `driver.get()` do?
3. What is the difference between `driver.close()` and `driver.quit()`?
4. Why is it useful to first create a very small script before writing a big test?
5. Name three browser session methods other than `get()`.

## Common mistakes

- Starting with a large end-to-end flow before basic setup works
- Forgetting imports such as `By`, `WebDriver`, or `ChromeDriver`
- Closing only one window when the whole session should end
- Not checking title or URL after navigation

## Where used in SDET/AI

- first project setup
- environment verification
- smoke navigation checks
- interview explanation of Selenium test flow
