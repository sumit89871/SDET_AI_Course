# Playwright TypeScript Demo

## What is built

This folder contains a small local Playwright + TypeScript practice project.

It includes:
- one local HTML practice page
- one iframe page
- one sample upload file
- one Playwright config
- one TypeScript test file

## Why it matters

This lets you practice Playwright basics without depending on an external website for every concept.

You can use it to practice:
- locators
- form filling
- checkbox handling
- dropdown selection
- file upload
- popup handling
- iframe handling
- web-first assertions

## Main files

- `demo-page.html` -> local UI practice page
- `frame-content.html` -> content used inside iframe
- `sample-upload.txt` -> upload practice file
- `playwright.config.ts` -> Playwright project config
- `package.json` -> dependencies and scripts
- `tsconfig.json` -> TypeScript settings for tests
- `tests/demo.spec.ts` -> sample tests

## How to run

From this `implementation/` folder:

```bash
npm.cmd install
npx playwright install
npm.cmd test
```

If you want to watch the browser:

```bash
npx playwright test --headed
```

## How to modify

- change text or labels in `demo-page.html`
- update the locator in `tests/demo.spec.ts`
- add new sections like modal, table, or login state
- create new tests one feature at a time

## Beginner rule

Before creating more files, first make sure you can:
- run the sample tests
- explain each locator used
- explain each assertion used
