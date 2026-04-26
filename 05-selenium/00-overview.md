# Overview

## Goal

Build the minimum effective Selenium understanding needed before Playwright, framework design, and interview-focused automation discussions.

Language direction for this module:
- Java first
- Python only as optional comparison context where useful

## Why this module comes here

Selenium makes more sense only after web fundamentals and testing fundamentals. You already know what the DOM is, why pages update late, and why testers care about validations. Now the job is to automate those browser actions in a stable way.

## Learning outcomes

By the end, you should be able to:
- explain Selenium, WebDriver, browser driver, and browser roles in simple words
- describe how a Selenium script opens a browser and performs actions
- locate elements using `id`, `name`, `className`, `tagName`, `linkText`, CSS, and XPath at beginner level
- use implicit wait, explicit wait, and expected conditions at beginner level
- handle text boxes, buttons, dropdowns, checkboxes, alerts, windows, and frames
- handle basic hover, right click, double click, and keyboard actions at beginner level
- explain common causes of flaky tests and reduce them with better locator and wait choices
- follow basic Selenium examples mainly in Java

## How to study this module

- Read one topic file at a time
- Compare every Selenium concept with something you already know from browser behavior
- Use the local practice page in `implementation/`
- Read the sample code slowly and say what each line is doing
- Focus on stability before speed

## Completion checklist

- [ ] I can explain how Selenium talks to the browser
- [ ] I can read common locator syntax without guessing
- [ ] I can choose a stable locator better than a weak locator
- [ ] I can explain why explicit wait is usually stronger than `sleep`
- [ ] I can handle alerts, windows, dropdowns, and frames at beginner level
- [ ] I can explain when to use `Actions` and when `Robot` is only a fallback
- [ ] I can explain at least five common causes of flaky Selenium tests
