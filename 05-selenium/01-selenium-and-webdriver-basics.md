# Selenium and WebDriver Basics

## What it is

Selenium is a browser automation tool.

At a high level, calling it a "tool" is correct.
At the coding level, Selenium is a library/framework you use in your program to control the browser.

So the simple beginner understanding is:
- Selenium as a concept = browser automation tool
- Selenium in code = automation library/framework you import and use

In simple words, Selenium lets your code behave like a user inside a browser.
Your script can:
- open a browser
- open a website
- find elements like buttons, links, text boxes, and dropdowns
- click, type, select, and read values
- check whether the page behaved correctly

So when people say "Selenium automation," they usually mean:
- opening a web application in a browser
- performing steps automatically
- validating expected results

### The most important beginner idea

Selenium is not the website.
Selenium is not the browser.
Selenium is not your test case itself.

Selenium is the tool and code library that helps your test code control the browser.

That one idea removes a lot of confusion.

### What Selenium is really doing

When you run a Selenium script, it does not "understand the business flow" like a human.
It only follows the instructions you give it.

For example, if your code says:
- open login page
- type username
- type password
- click login
- verify success message

Selenium simply performs those steps one by one.

It does not know:
- whether your locator is a good locator
- whether your test data is valid
- whether your expected result is correct

That logic must come from the tester.

### Why Selenium is mainly for web automation

Selenium is built for browser-based applications.

That means it works well for:
- websites
- web applications
- browser-based admin portals
- browser flows like login, checkout, search, and form submission

It is not mainly meant for:
- desktop software outside the browser
- mobile apps by itself
- API testing by itself

So if the application runs in Chrome, Edge, or Firefox, Selenium is relevant.

### What Selenium helps you verify

Selenium is often used to verify things such as:
- page opened successfully
- correct title or URL is shown
- button is clickable
- form accepts input
- validation message appears
- success message is displayed
- user is redirected to the correct page

This is why Selenium is common in:
- smoke testing
- regression testing
- repetitive UI checking

### Important related terms

These terms confuse beginners a lot, so keep them separate:

- Selenium = the browser automation library/framework you write code with
- test script = the code you write using Selenium
- WebDriver = the standard/protocol Selenium uses to send commands to the browser
- browser driver or browser automation connection = the layer that connects Selenium commands to the browser session
- browser = Chrome, Edge, Firefox, and so on
- element = a page item like input, button, link, checkbox, dropdown, or message

### Simple real-world picture

Think of the full setup like this:

- you = the tester
- your script = written instructions
- Selenium = the browser automation tool you access through code
- WebDriver = the communication method
- browser = the place where actions really happen
- website = the application under test

So if you write:

```java
driver.findElement(By.id("login-button")).click();
```

the click does not happen only inside your Java code.
Java sends the instruction through Selenium, Selenium uses WebDriver, and the browser performs the real click on the web page.

### Why beginners should care about this section

If you understand only this much clearly, many later Selenium topics become easier:
- locators make sense because Selenium must identify an element before acting
- waits make sense because the browser may not be ready when Selenium sends the command
- frames and windows make sense because Selenium must know which browser context it is working in
- flaky tests make sense because browser state and timing can change between runs

That is why Selenium basics are not just definitions. They are the foundation for every action you automate later.

## Why it matters

Without understanding this basic flow, beginners treat Selenium like magic. Then when something fails, they do not know whether the problem is:
- the locator
- the page timing
- the browser state
- the test code

## How it works

A simple Selenium flow:
1. your test code creates a driver object
2. Selenium sends commands through WebDriver
3. the browser receives the command
4. the browser performs the action
5. Selenium returns the result to your code

Think of it like this:
- your test code = the person giving instructions
- Selenium/WebDriver = the messenger
- browser = the place where the work actually happens

### What Selenium can and cannot do

Selenium can:
- work with browser UI elements
- read page title, URL, text, attributes, and state
- run small JavaScript when needed
- switch to alerts, frames, or windows

Selenium cannot directly:
- test desktop app UI that is outside the browser
- guarantee a locator is good just because it matches
- fix poor application performance or unstable environments

## How I use it

I use Selenium when I want to automate real user-like browser steps such as:
- login
- search
- form submission
- status verification
- navigation between pages

## Small examples

### Example 1: High-level browser flow

```text
Open browser -> open page -> find username field -> type value
-> find password field -> type value -> click login -> verify success message
```

### Example 2: Selenium Java example

```java
WebDriver driver = new ChromeDriver();
driver.get("https://example.com");

System.out.println(driver.getTitle());

driver.quit();
```

What each line does:
- `new ChromeDriver()` starts a Chrome session
- `driver.get(...)` opens a URL
- `driver.getTitle()` reads the current page title
- `driver.quit()` closes the whole browser session

## Quick practice

1. Explain Selenium in one or two lines.
2. Explain the difference between Selenium and the browser.
3. Explain WebDriver in simple words.
4. What happens between `driver.get()` and the browser actually opening the page?
5. Why is `driver.quit()` important?

## Common mistakes

- Thinking Selenium itself is the browser
- Thinking Selenium understands business logic automatically
- Forgetting to close the browser session
- Expecting Selenium to handle timing problems without waits

## Where used in SDET/AI

- regression test automation
- smoke test automation
- form and workflow automation
- interview questions about browser automation basics
