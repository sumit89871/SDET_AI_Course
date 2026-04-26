# Selenium Practice Implementation

## What this is

This folder contains a small local HTML page and Java-first Selenium practice code.

Purpose:
- practice locators on a stable page
- practice waits without depending on an external site
- practice checkbox, dropdown, alert, and iframe handling

## Files

- `demo-page.html` -> local page with form elements and dynamic message
- `frame-content.html` -> simple iframe content
- `pom.xml` -> Maven setup for the practice project
- `src/test/java/SeleniumPracticeDemo.java` -> beginner Java Selenium example
- `selenium_practice_demo.py` -> optional older Python reference

## How to run

1. Open terminal in the `implementation/` folder
2. Run:

```bash
mvn test
```

## What the script does

- opens the local demo page
- fills email and password
- clicks login
- waits for success message
- selects a dropdown value
- checks a checkbox
- accepts an alert
- switches into an iframe and types text

## Why this matters

This gives you a low-risk place to understand Selenium behavior before using a real application where timing, styling, and network behavior are more complex.
