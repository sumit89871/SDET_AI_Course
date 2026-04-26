# Module 05 - Selenium

This module takes the web and testing basics from earlier modules and turns them into actual browser automation work using Selenium.

Primary code focus:
- Java first

Why:
- many enterprise Selenium stacks use Java with Gradle or Maven, often with TestNG and Cucumber
- many SDET interviews expect Java-based Selenium familiarity
- Python is still useful, but Java should be the main learning path in this module

## PDF mapping

Maps to:
- PDF Module 5 - Selenium

Covered PDF bullet points:
- Selenium and WebDriver basics
- browser automation flow
- element locator strategies
- waits and synchronization
- common UI handling
- basic enterprise framework structure including BDD/Cucumber terms
- flaky test reduction basics
- simple structure and interview discussion around Selenium usage

## Why this module matters

Selenium is usually the first serious UI automation tool many SDETs learn. If web fundamentals explain what the browser is doing, Selenium explains how automation talks to that browser and verifies behavior step by step.

This module is important because beginners usually struggle with three things:
- not knowing what Selenium controls and what the browser does
- writing weak locators
- creating flaky tests by acting before the page is ready

## What you should finish here

- explain what Selenium, WebDriver, browser driver, and browser mean
- understand the basic automation flow from test code to browser action
- write and read common locators
- use waits instead of random sleep
- handle forms, dropdowns, alerts, windows, and frames at beginner level
- handle basic mouse and keyboard interactions using `Actions`
- recognize common reasons for flaky UI tests
- read Selenium examples mainly in Java syntax

## Study order

1. `00-overview.md`
2. `01-selenium-and-webdriver-basics.md`
3. `02-driver-setup-and-first-script.md`
4. `03-finding-elements-and-locators.md`
5. `04-waits-and-synchronization.md`
6. `05-handling-common-ui-elements.md`
7. `06-mouse-keyboard-actions-and-robot.md`
8. `07-flaky-tests-debugging-and-good-practices.md`
9. `08-selenium-project-setup-from-scratch.md`
10. `implementation/README.md`
11. `exercises.md`
12. `cheatsheet.md`
13. `interview-questions.md`

## Files in this module

- `00-overview.md` -> learning path and checklist
- topic files -> short but complete beginner notes
- `implementation/` -> local practice page and Java-first Selenium example code
- `exercises.md` -> focused practice
- `cheatsheet.md` -> fast revision
- `interview-questions.md` -> interview prep

## Topic rule used in this module

Every topic should help you do three things:
- understand what Selenium is actually controlling
- connect browser behavior to locator and wait decisions
- write safer beginner automation instead of trial-and-error scripts
