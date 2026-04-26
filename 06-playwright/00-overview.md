# Overview

## Goal

Build the minimum effective Playwright understanding needed for interviews, modern UI automation work, and future framework design.

Language direction for this module:
- TypeScript first

## Why this module comes here

After Selenium, Playwright becomes easier to understand because you already know:
- what a browser does
- what DOM elements are
- why waits matter
- why flaky tests happen

Now the job is to learn the modern Playwright style:
- stronger locators
- auto-waiting
- web-first assertions
- better debugging tools
- easier API + UI combination

## Learning outcomes

By the end, you should be able to:
- explain what Playwright is in simple words
- explain how Playwright differs from Selenium at a high level
- read and write beginner-friendly Playwright tests in TypeScript
- understand the small amount of TypeScript needed for test files, fixtures, and helper code
- use `page`, `locator`, and `expect` confidently
- handle forms, dropdowns, checkboxes, dialogs, uploads, new tabs, and iframes
- explain auto-waiting and why it reduces flaky tests
- use API requests, authentication reuse, and storage state at beginner level
- explain trace, screenshot, video, and debug usage in interviews

## How to study this module

- Read one topic file at a time
- Do not rush into framework structure before basic test writing feels easy
- Compare each concept with the Selenium version you already know
- Read the TypeScript code slowly and say what each line is doing
- Practice with the local demo project in `implementation/`

## Completion checklist

- [ ] I can explain what Playwright is and why teams use it
- [ ] I can read a basic TypeScript Playwright test without fear
- [ ] I can choose strong locators like role, label, text, and test id
- [ ] I can explain what Playwright auto-waits for and what it does not solve automatically
- [ ] I can use web-first assertions instead of manual timing logic
- [ ] I can handle common UI elements and page flows at beginner level
- [ ] I can explain storage state, API + UI login flow, and fixture basics
- [ ] I can use trace and screenshots to debug failures
