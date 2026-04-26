# Module 06 - Playwright

This module turns your web and testing basics into modern browser automation using Playwright.

Primary code focus:
- TypeScript first

Why:
- the official Playwright setup flow commonly starts with TypeScript
- many modern SDET teams using Playwright prefer TypeScript for test code, fixtures, page objects, and API helpers
- TypeScript helps beginners catch mistakes earlier than plain JavaScript

## PDF mapping

Maps to:
- PDF Module 5 - Playwright and modern UI automation

Covered PDF bullet points:
- Playwright basics and browser automation flow
- Playwright project setup and first test
- TypeScript basics needed specifically for Playwright work
- locators, assertions, waits, and common UI interactions
- test isolation, fixtures, hooks, and reusable code structure
- screenshots, videos, tracing, and debugging basics
- API + UI combination flow and authentication reuse basics
- Playwright vs Selenium interview comparison

## Why this module matters

Playwright is one of the strongest modern UI automation tools for SDET roles. It gives you:
- cleaner waits through auto-waiting and web-first assertions
- strong locator support
- good debugging tools like trace viewer
- useful support for API + UI flows in the same framework

This module is important because beginners usually struggle with:
- not understanding what Playwright is waiting for automatically
- mixing up locator creation and action execution
- writing weak selectors when better locators are available
- not knowing how TypeScript fits into Playwright project code

## What you should finish here

- explain what Playwright is and how it talks to the browser
- understand the minimum TypeScript needed to read and write Playwright tests confidently
- create a Playwright project and run a simple test
- use locators, assertions, and waits at beginner-to-interview level
- handle common form and page interactions
- understand storage state, API + UI combinations, and basic auth reuse
- explain fixtures, hooks, page objects, and basic framework structure
- use trace, screenshots, videos, and inspector for debugging
- answer basic Selenium vs Playwright interview questions

## Study order

1. `00-overview.md`
2. `01-playwright-and-browser-automation-basics.md`
3. `02-typescript-for-playwright.md`
4. `03-playwright-setup-and-first-test.md`
5. `04-locators-and-web-first-assertions.md`
6. `05-handling-ui-elements-and-waits.md`
7. `06-api-testing-auth-and-reuse.md`
8. `07-playwright-framework-structure-and-best-practices.md`
9. `08-trace-screenshots-videos-and-debugging.md`
10. `implementation/README.md`
11. `exercises.md`
12. `cheatsheet.md`
13. `interview-questions.md`

## Files in this module

- `00-overview.md` -> learning path and checklist
- topic files -> short but complete beginner notes
- `implementation/` -> local TypeScript Playwright demo project and practice page
- `exercises.md` -> focused practice
- `cheatsheet.md` -> fast revision
- `interview-questions.md` -> interview prep

## Topic rule used in this module

Every topic should help you do three things:
- understand how Playwright behaves differently from Selenium
- write stable tests without depending on random waits
- read and write TypeScript Playwright code without getting blocked by syntax

## Branch and commit

- Branch: `module/playwright`
- Suggested commit: `feat(module): add playwright with typescript notes and starter project`
