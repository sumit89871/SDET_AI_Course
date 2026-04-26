# Playwright Framework Structure and Best Practices

## What it is

As tests grow, you should organize Playwright code so it stays readable, reusable, and easy to debug.

A beginner-friendly Playwright framework usually includes:
- tests
- page objects or page helpers
- fixtures
- utility functions
- test data
- configuration
- reports and artifacts

This does not mean you should build a huge framework on day one.

It means you should understand where code belongs as the project grows.

## Why it matters

Without structure, automation code becomes:
- repeated
- hard to update
- hard to debug
- hard to explain in interviews
- risky when many people work on it

Good structure separates responsibilities.

Simple beginner rule:
- test file says what behavior is verified
- page object says how to interact with a page
- fixture prepares reusable test resources
- utility does small supporting work
- config controls project-level settings

## Core terms

### 1. Test file

A test file contains test scenarios.

Example:

```text
tests/login.spec.ts
```

It should focus on:
- user flow
- expected behavior
- assertions

### 2. Page object

A page object represents one page or one important page section.

It stores:
- repeated locators
- repeated actions
- page-specific methods

Example:
- `LoginPage`
- `DashboardPage`
- `CheckoutPage`

### 3. Fixture

A fixture provides reusable test resources.

Playwright built-in fixtures include:
- `page`
- `context`
- `browser`
- `request`

Custom fixtures can provide:
- logged-in page
- page object instances
- created test data

### 4. Utility

A utility is a helper that is not tied to one page.

Examples:
- date helper
- random email generator
- API data builder
- file path helper

### 5. Config

`playwright.config.ts` stores project-level settings.

Examples:
- browser list
- base URL
- retries
- reporter
- trace
- screenshot
- video

## How it works

## 1. A simple project shape

Start simple:

```text
playwright-project/
  package.json
  playwright.config.ts
  tests/
    login.spec.ts
```

Then grow only when needed:

```text
playwright-project/
  package.json
  playwright.config.ts
  tests/
    login.spec.ts
    dashboard.spec.ts
  pages/
    LoginPage.ts
    DashboardPage.ts
  fixtures/
    testFixtures.ts
  utils/
    dataFactory.ts
  test-data/
    users.json
```

## 2. What belongs where

`tests/`
- scenarios
- high-level test flow
- assertions

`pages/`
- page locators
- page actions
- page-specific helper methods

`fixtures/`
- reusable setup objects
- custom `test` extensions

`utils/`
- non-page helper functions
- random data
- API helper methods

`test-data/`
- reusable input data
- JSON files
- test user details

## 3. Page object in beginner terms

A page object is a TypeScript class that represents one page.

Example:

```ts
import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async expectLoginSuccess(): Promise<void> {
    await expect(this.page.getByText('Welcome')).toBeVisible();
  }
}
```

How to read it:
- `class LoginPage` creates a page object blueprint
- `constructor(private page: Page)` stores the Playwright page
- `open()` opens the login page
- `login(...)` performs login actions
- `expectLoginSuccess()` verifies login result

Simple memory rule:
- tests say what flow is being tested
- page object contains page interaction details

## 4. Using a page object in a test

```ts
import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('user can login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('user@example.com', 'secret123');
  await loginPage.expectLoginSuccess();
});
```

How to read this:
- create `LoginPage` object using current `page`
- open login page
- perform login
- verify success

This is easier to read than repeating locators in every test.

## 5. Should assertions stay in page objects?

There are two common styles.

Style 1: assertions in tests

```ts
await loginPage.login('user@example.com', 'secret123');
await expect(page.getByText('Welcome')).toBeVisible();
```

Style 2: page object has assertion helper

```ts
await loginPage.login('user@example.com', 'secret123');
await loginPage.expectLoginSuccess();
```

Beginner rule:
- keep important business expectations visible in the test when learning
- assertion helper methods are okay when they stay clear and readable

Do not hide everything so much that the test no longer explains what it verifies.

## 6. Hooks

Hooks are setup or cleanup blocks.

Common hooks:
- `test.beforeEach()`
- `test.afterEach()`
- `test.beforeAll()`
- `test.afterAll()`

Example:

```ts
test.beforeEach(async ({ page }) => {
  await page.goto('/login');
});
```

What this means:
- before every test in this file, open login page

Use hooks for:
- repeated navigation
- common setup
- cleanup

Avoid:
- hiding major test steps in hooks
- making test flow hard to read

## 7. Fixtures

Fixtures are one of Playwright's strongest framework features.

Built-in fixture example:

```ts
test('example', async ({ page, request }) => {
  // page is browser page
  // request is API request context
});
```

Playwright gives these automatically.

Custom fixture idea:

```ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  }
});
```

Simple beginner meaning:
- extend Playwright's test
- create `loginPage` once when test needs it
- use it inside tests

Usage:

```ts
test('user can login', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login('user@example.com', 'secret123');
});
```

You do not need custom fixtures on day one, but you should know why teams use them.

## 8. Config basics

Example `playwright.config.ts`:

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  use: {
    baseURL: 'https://example.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } }
  ]
});
```

What each part means:
- `testDir` -> where tests are
- `retries` -> rerun failed test once
- `baseURL` -> common starting URL
- `trace` -> record trace on retry
- `screenshot` -> screenshot only when test fails
- `projects` -> browsers/devices to run against

## 9. Test data

Do not hardcode every value everywhere.

Small data object:

```ts
const validUser = {
  email: 'user@example.com',
  password: 'secret123'
};
```

Using it:

```ts
await loginPage.login(validUser.email, validUser.password);
```

For bigger frameworks, test data may come from:
- JSON file
- environment variables
- API setup
- database later

## 10. Environment values

Environment values are things that change between environments:
- base URL
- username
- password
- API URL
- feature flags

Do not hardcode secrets in test files.

Beginner rule:
- normal sample data can be in test data files
- secrets should come from environment variables or secure config in real projects

## 11. Best practices

Use these from the start:
- keep one test focused on one behavior
- prefer strong locators
- assert meaningful outcomes
- avoid hard waits
- create page objects only when repetition appears
- keep page objects simple
- use API setup when UI setup is not the test focus
- keep test names readable
- use trace/screenshots for failure debugging

## 12. Selenium vs Playwright framework thinking

Selenium enterprise frameworks often include:
- driver factory
- hooks
- page objects
- config reader
- TestNG/JUnit/Cucumber runner

Playwright frameworks often include:
- Playwright Test runner
- config file
- built-in fixtures
- page objects
- custom fixtures
- storage state setup
- trace/report configuration

Simple difference:
- Selenium needs more framework plumbing around WebDriver
- Playwright gives more runner and fixture support out of the box

But both need:
- clean locators
- reusable page actions
- good assertions
- stable test data
- debugging strategy

## How I use it

My practical build order:
1. create one working test
2. add second similar test
3. move repeated page actions into page object
4. move repeated data into data object or file
5. add fixtures only when reuse becomes real
6. configure trace, screenshot, and report
7. keep improving structure as the suite grows

I do not build a giant framework before basic tests are stable.

## Small examples

### Example 1: Test without page object

```ts
test('user can login', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('user@example.com');
  await page.getByLabel('Password').fill('secret123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Welcome')).toBeVisible();
});
```

### Example 2: Test with page object

```ts
test('user can login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('user@example.com', 'secret123');
  await loginPage.expectLoginSuccess();
});
```

### Example 3: Hook

```ts
test.beforeEach(async ({ page }) => {
  await page.goto('/login');
});
```

### Example 4: Utility function

```ts
export function uniqueEmail(): string {
  return `user-${Date.now()}@example.com`;
}
```

## Quick practice

1. What should usually stay inside `tests/`?
2. What should usually stay inside `pages/`?
3. What is a page object in simple words?
4. What is the job of `playwright.config.ts`?
5. What is a fixture?
6. Name two built-in Playwright fixtures.
7. Why should you not create a giant framework on day one?
8. What is one difference between Selenium framework setup and Playwright framework setup?
9. Why should secrets not be hardcoded in test files?

## Common mistakes

- Building a huge framework before basic tests work
- Putting all locators and actions directly in every test forever
- Moving code into page objects too early without real repetition
- Hiding important assertions so tests become unreadable
- Using fixtures before understanding normal `page` tests
- Hardcoding environment values everywhere
- Treating Playwright like Selenium and rebuilding unnecessary driver plumbing

## Where used in SDET/AI

- scalable Playwright automation suites
- interview explanation of framework design
- maintainable UI + API automation
- team code reviews
- CI/CD automation later
