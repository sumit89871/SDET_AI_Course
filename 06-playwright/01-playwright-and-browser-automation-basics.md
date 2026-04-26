# Playwright and Browser Automation Basics

## What it is

Playwright is a modern browser automation tool.

At a high level, calling it a "tool" is correct.
At the coding level, Playwright is a library plus a test runner that you use in your project to control browsers and verify web application behavior.

Simple beginner understanding:
- Playwright as a concept = modern browser automation tool
- Playwright in code = package you import and use in TypeScript tests
- Playwright Test = the built-in test runner that runs your Playwright tests

In simple words, Playwright lets your code behave like a user inside a browser.
Your test can:
- open a browser page
- open a website
- find buttons, links, text boxes, dropdowns, and messages
- click, type, select, upload, and read values
- verify whether the page behaved correctly

So when people say "Playwright automation," they usually mean:
- opening a web application in a browser
- performing user-like steps automatically
- validating the expected result with assertions

## The most important beginner idea

Playwright is not the website.
Playwright is not the browser itself.
Playwright is not the test case idea in your mind.

Playwright is the automation tool and code library that helps your test code control the browser.

That one idea removes a lot of confusion.

Example:

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

The click does not happen only inside your TypeScript file.
Your TypeScript test tells Playwright what to do, Playwright communicates with the browser, and the browser performs the real click on the page.

### Decode this exact line slowly

This line looks scary only because many small ideas are joined together.

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

Read it in this order:

```text
await -> page -> getByRole(...) -> click()
```

Meaning:
- `await` -> wait until this browser action finishes before going to the next line
- `page` -> the current browser tab/page Playwright is controlling
- `getByRole(...)` -> find an element by what it is on the page
- `'button'` -> the element should be a button
- `{ name: 'Login' }` -> the button's visible/accessibility name should be `Login`
- `.click()` -> click that button

So the full sentence means:

```text
Wait for Playwright to find the Login button on the current page and click it.
```

### Where did `page` come from?

In a Playwright test, you usually see code like this:

```ts
test('user can login', async ({ page }) => {
  await page.getByRole('button', { name: 'Login' }).click();
});
```

In `async ({ page })`:
- `async` means this test function can wait for browser actions
- `{ page }` means Playwright gives the test a ready browser page
- together, it means "run an async test function using the page provided by Playwright"

The `page` is given by Playwright Test.

You did not create it manually here.
Playwright creates a browser page for the test and passes it into your test function.

Simple memory:
- `page` = browser tab given to you by Playwright

### Where did `getByRole()` come from?

`getByRole()` is a Playwright method available on `page`.

It means:

```text
Find an element by its role.
```

A role is the job of an element on the page.

Examples:
- button
- link
- heading
- checkbox
- textbox

So this:

```ts
page.getByRole('button')
```

means:

```text
find a button on the page
```

And this:

```ts
page.getByRole('button', { name: 'Login' })
```

means:

```text
find the button named Login
```

### Why are there dots?

Dots mean "use something inside the previous object."

```ts
page.getByRole('button', { name: 'Login' }).click();
```

Breakdown:
- `page` has a method called `getByRole`
- `getByRole(...)` returns a locator for the Login button
- that locator has a method called `click`

Simple memory:

```text
page -> find element -> perform action
```

### What is `{ name: 'Login' }`?

This is a TypeScript/JavaScript object.

It gives extra details to `getByRole()`.

```ts
{ name: 'Login' }
```

Meaning:
- `name` is the option name
- `'Login'` is the value

In plain English:

```text
Find a button whose name is Login.
```

Do not worry if object syntax is new.
For now, remember:

```ts
{ name: 'Login' }
```

is just extra information passed to Playwright so it finds the correct button.

## What Playwright is really doing

When you run a Playwright test, Playwright does not understand your business flow like a human.

It only follows the instructions you give it.

For example, if your test says:
- open login page
- type email
- type password
- click login
- verify success message

Playwright performs those steps.

It does not automatically know:
- whether your test data is valid
- whether your assertion is correct
- whether your locator is the best locator
- whether the product behavior itself is correct

Those decisions must come from the tester.

## Why Playwright is mainly used for web automation

Playwright is built for browser-based applications.

It works well for:
- websites
- web applications
- browser-based admin portals
- modern single-page applications
- login, checkout, search, upload, dashboard, and form flows

It is not mainly meant for:
- desktop application UI outside the browser
- native mobile app UI by itself
- replacing all API testing tools

Important:
- Playwright can do API requests
- but its strongest identity is still browser automation and end-to-end web testing

## What Playwright helps you verify

Playwright is often used to verify:
- page opened successfully
- title or URL changed correctly
- heading or message is visible
- button is enabled and clickable
- form accepts input
- validation message appears
- file upload shows the uploaded file name
- user moves to the correct page after an action
- data created through API appears in UI

This is why Playwright is common in:
- smoke testing
- regression testing
- cross-browser testing
- UI + API end-to-end flows

## Important related terms

These terms confuse beginners, so keep them separate.

- Playwright = browser automation library and tooling
- Playwright Test = test runner that runs tests written with `test(...)`
- test script = the TypeScript code you write
- `page` = one browser tab/page used by a test
- browser = Chromium, Firefox, or WebKit
- browser context = isolated browser session, like a clean profile
- locator = smart instruction for finding an element
- assertion = verification of expected behavior
- trace = recorded test execution details for debugging

## Simple real-world picture

Think of the full setup like this:

- you = tester
- your test file = written instructions
- Playwright Test = runner that starts and organizes execution
- Playwright = automation engine
- browser = place where actions really happen
- website = application under test

So this code:

```ts
await page.getByLabel('Email').fill('user@example.com');
```

means:
- use the current browser page
- find the input connected to label `Email`
- type the email into that input
- wait for the operation to complete before moving to the next line

## Playwright vs Selenium mental model

Selenium mental model often starts like this:

```text
WebDriver -> findElement -> WebElement -> action
```

Playwright mental model often starts like this:

```text
test -> page -> locator -> action/assertion
```

Selenium example:

```java
driver.findElement(By.id("email")).sendKeys("user@test.com");
```

Playwright example:

```ts
await page.getByLabel('Email').fill('user@test.com');
```

Both are automating a browser, but the style is different:
- Selenium usually exposes more WebDriver-style control
- Playwright gives a higher-level test runner, locators, auto-waiting, and trace tooling by default

## Why beginners should care about this section

If you understand only this much clearly, later Playwright topics become easier:
- locators make sense because Playwright must identify an element before acting
- assertions make sense because automation must verify behavior, not just click
- waits make sense because the browser and backend may not be ready immediately
- contexts make sense because tests should stay isolated from each other
- trace makes sense because failures need evidence, not guessing

That is why Playwright basics are not just definitions. They are the foundation for every test you automate later.

## Why it matters

Without understanding this flow, beginners treat Playwright like magic.
Then when something fails, they do not know whether the issue is:
- locator
- timing
- wrong page
- iframe or popup context
- test data
- product bug
- missing assertion

Playwright gives good tools, but the tester still needs clear thinking.

## How it works

A simple Playwright flow:
1. Playwright Test starts the test
2. Playwright creates a browser context and page for the test
3. your test opens a URL
4. your test finds elements using locators
5. Playwright performs browser actions
6. your test verifies expected behavior using assertions
7. Playwright closes or cleans up the test session

### What Playwright can and cannot do

Playwright can:
- control browser UI
- open pages
- click, type, select, upload, and read text
- work with popups, iframes, downloads, and dialogs
- make API requests
- capture screenshots, videos, and traces

Playwright cannot automatically:
- decide what your business rule should be
- guarantee your test data is correct
- make a bad locator stable
- fix a slow backend
- replace tester judgment

## How I use it

I use Playwright when I want to automate user-like browser steps such as:
- login
- search
- form submission
- upload
- dashboard validation
- API-created data verification in UI

I use the test runner for:
- running tests
- retries
- reports
- trace/screenshots/videos
- browser project configuration

## Small examples

### Example 1: High-level browser flow

```text
Open page -> find email input -> type email -> find password input
-> type password -> click login -> verify success message
```

### Example 2: Minimal TypeScript test

```ts
import { test, expect } from '@playwright/test';

test('example page has title', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

What each line does:
- `import { test, expect } ...` brings Playwright test tools into the file
- `test(...)` creates one test case
- `async ({ page }) => { ... }` receives a ready browser page from Playwright
- `await page.goto(...)` opens the URL and waits for navigation work
- `await expect(page).toHaveTitle(...)` verifies page title with waiting built in

### Example 3: User action plus verification

```ts
await page.getByLabel('Email').fill('user@test.com');
await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByText('Welcome')).toBeVisible();
```

Simple meaning:
- type email
- click login
- verify welcome text appears

## Quick practice

1. Explain Playwright in one or two lines.
2. Explain the difference between Playwright and the browser.
3. What is `page` in simple words?
4. What happens when `page.goto()` runs?
5. Why is `expect(...)` important after actions?
6. Explain one difference between Selenium's `driver.findElement(...)` and Playwright's locator style.

## Common mistakes

- Thinking Playwright itself is the browser
- Thinking Playwright understands business logic automatically
- Writing action-only tests without assertions
- Thinking auto-waiting means timing problems can never happen
- Using CSS selectors immediately without checking better locator options
- Forgetting that `await` is needed for async Playwright operations

## Where used in SDET/AI

- modern UI automation
- smoke and regression testing
- cross-browser validation
- API + UI end-to-end checks
- interview questions comparing Selenium and Playwright
