# Playwright Setup and First Test

## What it is

Before Playwright can automate anything, you need a basic project setup:
- Node.js installed
- npm available
- Playwright dependency installed
- Playwright browsers installed
- TypeScript test files
- a config file
- one small test that opens a page and verifies something

For this course, the main setup direction is:
- TypeScript
- Playwright Test
- npm

## Why it matters

Many beginner errors happen before real automation starts:
- Node.js is not installed
- npm command is blocked or unavailable
- Playwright dependency is missing
- browsers are not installed
- test file is in the wrong folder
- command runs successfully but no test is discovered
- beginner confuses project setup with test logic

If setup is unclear, Playwright starts looking harder than it really is.

## Core terms

Read these before the setup steps.

### 1. Node.js

Node.js lets your computer run JavaScript and TypeScript tooling outside the browser.

Simple beginner understanding:
- browser runs JavaScript inside websites
- Node.js runs JavaScript tooling on your machine

Playwright projects use Node.js because Playwright for TypeScript/JavaScript is distributed through npm packages.

Check Node:

```bash
node -v
```

### 2. npm

npm is the package manager that comes with Node.js.

Simple beginner understanding:
- npm downloads libraries
- npm runs project commands
- npm reads `package.json`

Check npm on Windows:

```bash
npm.cmd -v
```

Why `npm.cmd` is shown:
- on some Windows machines, `npm` may be blocked by PowerShell script policy
- `npm.cmd` usually avoids that PowerShell `.ps1` issue

### 3. `package.json`

`package.json` is the project file that lists:
- project name
- scripts
- dependencies
- dev dependencies

Example idea:

```json
{
  "scripts": {
    "test": "playwright test"
  },
  "devDependencies": {
    "@playwright/test": "^1.54.0"
  }
}
```

Simple meaning:
- scripts are shortcuts you can run
- dependencies are libraries needed by the project

### 4. `node_modules`

`node_modules` is the folder where npm installs downloaded packages.

Important:
- beginners should not manually edit this folder
- it can be large
- it is usually ignored by Git

### 5. `package-lock.json`

`package-lock.json` records exact installed dependency versions.

Why it matters:
- helps everyone install the same versions
- makes project setup more repeatable

### 6. Playwright browsers

Installing `@playwright/test` is not always enough.
Playwright also needs browser binaries.

Install browsers:

```bash
npx.cmd playwright install
```

If browsers are missing, tests may fail with a message asking you to run `npx playwright install`.

## How it works

At a beginner level, the setup flow is:
1. create a project folder
2. initialize Playwright or create project files
3. install dependencies
4. install Playwright browsers
5. create or review `playwright.config.ts`
6. create a test file under `tests/`
7. run the test
8. read the result and report

## Common initialization command

For a new project, you will commonly see:

```bash
npm init playwright@latest
```

This command usually asks questions like:
- TypeScript or JavaScript
- where to put tests
- whether to add GitHub Actions
- whether to install browsers

For this course, choose:
- TypeScript
- `tests` folder
- install browsers if asked

## Project file structure

A simple Playwright project often looks like:

```text
playwright-ts-project/
  package.json
  package-lock.json
  playwright.config.ts
  tests/
    login.spec.ts
```

As the framework grows:

```text
playwright-ts-project/
  playwright.config.ts
  tests/
  pages/
  utils/
  test-data/
```

Do not start with a huge structure on day one.
First make one test run.

## What the main files mean

### `playwright.config.ts`

This is the main Playwright configuration file.

It can control:
- test folder
- browser projects
- base URL
- retries
- timeout
- reporter
- trace
- screenshot
- video

Beginner example:

```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://example.com',
    trace: 'on-first-retry'
  }
});
```

Meaning:
- tests are inside `tests/`
- base URL is configured once
- trace is captured when a retry happens

### Why you may not see active `baseURL`

When Playwright generates a new project, it may add `baseURL` as a commented example:

```ts
use: {
  /* Base URL to use in actions like `await page.goto('/')`. */
  // baseURL: 'http://localhost:3000',

  trace: 'on-first-retry',
}
```

The `//` means the line is commented.

So this is not active:

```ts
// baseURL: 'http://localhost:3000',
```

To use it, remove `//` and set your real application URL:

```ts
use: {
  baseURL: 'https://the-internet.herokuapp.com',
  trace: 'on-first-retry',
}
```

After that, your test can use a relative path:

```ts
await page.goto('/login');
```

Playwright combines it like this:

```text
baseURL + '/login'
= https://the-internet.herokuapp.com/login
```

Without active `baseURL`, you should use the full URL:

```ts
await page.goto('https://the-internet.herokuapp.com/login');
```

Beginner rule:
- commented `baseURL` = example only, not running
- active `baseURL` = Playwright can use relative paths like `/login`

### `tests/example.spec.ts`

This is a test file.

Important:
- `.spec.ts` is a common Playwright test file naming style
- `spec` means specification or test scenario file
- Playwright looks for test files based on config and naming rules

### `test(...)`

`test(...)` defines one test case.

```ts
test('home page has correct heading', async ({ page }) => {
  // steps go here
});
```

In `async ({ page })`:
- `async` means this test function can wait for browser actions
- `{ page }` means Playwright gives this test a ready browser page
- the code inside `{ ... }` is the actual test body

### `page`

`page` is the active browser tab/page for that test.

In most beginner tests, `page` is the main object you use.

## First test example

Create this file first:

```text
tests/example.spec.ts
```

Your project should look like this:

```text
playwright-ts-project/
  playwright.config.ts
  tests/
    example.spec.ts
```

Simple meaning:
- `tests/` is the folder where Playwright looks for test files
- `example.spec.ts` is the test file name
- `.ts` means TypeScript file
- `.spec.ts` means this file contains test scenarios

Add this code inside `tests/example.spec.ts`:

```ts
import { test, expect } from '@playwright/test';

test('home page has correct heading', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.getByRole('heading')).toBeVisible();
});
```

What each line does:
- import test tools
- define one test
- receive a page from Playwright
- open the website
- verify a heading is visible
- `expect(...)` means verify/assert that something should be true
- `toBeVisible()` is the condition, meaning the element should be visible on the page

### Easier way to understand the first test syntax

Original code:

```ts
test('home page has correct heading', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.getByRole('heading')).toBeVisible();
});
```

Do not try to understand all brackets at once.
Understand it in layers.

```ts
test(testName, functionToRun);
```

That is the basic idea.

Layer 1: test name

```ts
const testName = 'home page has correct heading';
```

Layer 2: function to run

```ts
const functionToRun = async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.getByRole('heading')).toBeVisible();
};
```

Layer 3: pass both into `test`

```ts
test(testName, functionToRun);
```

Playwright usually writes all of that directly in one place:

```ts
test('home page has correct heading', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.getByRole('heading')).toBeVisible();
});
```

Meaning:
- create a test named `home page has correct heading`
- when the test runs, Playwright gives a `page`
- use that page to open the site
- verify heading is visible

Simple memory:

```text
test('test name', async ({ page }) => {
  test steps
});
```

In plain English:

```text
Define a test, give it a name, and tell Playwright what function to run.
```

Run it from the project root folder:

```bash
npx.cmd playwright test
```

Project root means the folder where `playwright.config.ts` is present.

## A more realistic first test

Use this public practice site:

```text
https://the-internet.herokuapp.com/login
```

Known practice credentials:
- username: `tomsmith`
- password: `SuperSecretPassword!`

This site is better than random public sites for first automation practice because:
- it is built for automation practice
- the login page is simple
- expected success and error messages are clear
- credentials are public and stable for learning

```ts
import { test, expect } from '@playwright/test';

test('user can submit login form', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.getByLabel('Username').fill('tomsmith');
  await page.getByLabel('Password').fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('You logged into a secure area!')).toBeVisible();
});
```

How to read it:
- open page
- fill username
- fill password
- click login
- verify success message

Important:
- the test does not stop at clicking
- it verifies the result

Optional local practice:
- `file:///C:/path/to/demo-page.html` is only for when you are using a local HTML file from this course repo
- for your own first generated Playwright project, use the public practice site above

## Common run commands

Run all tests:

```bash
npx.cmd playwright test
```

Run one file:

```bash
npx.cmd playwright test tests/demo.spec.ts
```

Run headed:

```bash
npx.cmd playwright test --headed
```

Headed means browser is visible during execution; headless means tests run in the background without showing the browser.

Open HTML report:

```bash
npx.cmd playwright show-report
```

Run through package script:

```bash
npm.cmd test
```

## What command should I use on Windows?

Use:

```bash
npm.cmd test
```

or:

```bash
npx.cmd playwright test
```

Why:
- PowerShell may block `npm.ps1` or `npx.ps1`
- `.cmd` versions usually work better on Windows in this setup

## How to read Playwright syntax like a beginner

Example:

```ts
await page.getByLabel('Email').fill('tester@example.com');
```

Read it left to right:
- `await` -> wait for this async operation
- `page` -> current browser page
- `getByLabel('Email')` -> find input connected to label `Email`
- `fill(...)` -> replace the input value with given text

Example:

```ts
await expect(page.getByTestId('result-message')).toHaveText('Login successful');
```

Meaning:
- start an assertion
- target the element with test id `result-message`
- wait until its text becomes `Login successful`

## Common setup problems

### Problem 1: npm script blocked on Windows

Symptom:
- PowerShell says `npm.ps1 cannot be loaded`

Practical workaround:

```bash
npm.cmd -v
```

Use `.cmd` commands in this course when needed.

### Problem 2: Browsers not installed

Symptom:
- Playwright says executable does not exist
- message asks to run `npx playwright install`

Fix:

```bash
npx.cmd playwright install
```

### Problem 3: No tests found

Common causes:
- test file is not under the configured `testDir`
- file name does not match expected pattern
- command is running from the wrong folder

Check:
- current folder contains `playwright.config.ts`
- test file is inside `tests/`
- file ends with `.spec.ts` or `.test.ts`

### Problem 4: Test passes but did not verify anything useful

This can happen when the test only clicks and does not assert.

Bad test shape:

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

Better test shape:

```ts
await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByText('Login successful')).toBeVisible();
```

## How I use it

I start with a tiny test first:
- open one page
- locate one element
- perform one action
- verify one result

If that works, then I add:
- more locators
- more assertions
- fixtures
- page objects
- API setup
- reports and trace

## Small examples

Read page title:

```ts
await expect(page).toHaveTitle(/Practice/);
```

Check URL:

```ts
await expect(page).toHaveURL(/dashboard/);
```

Count cards:

```ts
await expect(page.locator('.card')).toHaveCount(3);
```

Run one test file:

```bash
npx.cmd playwright test tests/demo.spec.ts
```

## Quick practice

1. What is the purpose of Node.js in a Playwright TypeScript project?
2. What is npm used for?
3. What is `package.json`?
4. What is `playwright.config.ts`?
5. What does `page` represent?
6. Write the command to run all tests on Windows using `.cmd`.
7. What should you do if Playwright says browser executable is missing?
8. Why should your first test include an assertion?

## Common mistakes

- Trying to learn fixtures, POM, and API testing before one basic test works
- Running commands from the wrong folder
- Forgetting to install Playwright browsers
- Confusing `package.json` with `playwright.config.ts`
- Ignoring `No tests found` and assuming Playwright is broken
- Using `waitForTimeout()` immediately instead of proper assertions
- Writing action-only tests with no real validation

## Where used in SDET/AI

- first Playwright project setup
- local practice
- interview explanation of execution flow
- framework creation
- CI/CD preparation later
