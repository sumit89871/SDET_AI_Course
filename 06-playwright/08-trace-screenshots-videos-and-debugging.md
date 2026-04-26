# Trace, Screenshots, Videos, and Debugging

## What it is

Playwright includes strong debugging tools such as:
- trace
- screenshots
- videos
- headed mode
- inspector
- HTML report
- console and network clues

These tools help you understand what happened when a test failed.

Simple beginner understanding:
- error message tells you where the test failed
- trace/screenshot/video helps you understand why it failed

## Why it matters

UI automation failures are not always obvious.

Example failure:

```text
TimeoutError: expect(locator).toHaveText("Login successful") failed
```

This tells you the expected text did not appear.

But it does not immediately tell you:
- did login button click happen
- was email typed correctly
- was password wrong
- did validation error appear
- did page stay on old URL
- did backend fail
- was the locator wrong

Debugging tools provide evidence so you do not guess blindly.

## How it works

## 1. Playwright HTML report

After running tests, Playwright can create an HTML report.

Open it:

```bash
npx.cmd playwright show-report
```

The report can show:
- passed tests
- failed tests
- error messages
- attachments like screenshots, videos, and traces depending on config

Beginner use:
- first read which test failed
- then open failure details
- then inspect screenshot/trace if available

## 2. Trace

Trace is one of Playwright's most useful debugging features.

It can show:
- test steps
- actions
- locators
- page snapshots
- before/after states
- console messages
- network information depending on capture

Simple meaning:
- trace is like a replayable recording of the test execution details

Config example:

```ts
use: {
  trace: 'on-first-retry'
}
```

Common trace options:
- `off` -> do not collect trace
- `on` -> collect trace for every test
- `retain-on-failure` -> keep trace when test fails
- `on-first-retry` -> collect trace on first retry

Beginner recommendation:
- use `on-first-retry` or `retain-on-failure`
- avoid collecting trace for every test in large suites unless needed

## 3. Screenshots

Screenshots capture the visual page state at a specific moment.

Manual screenshot:

```ts
await page.screenshot({ path: 'test-results/home-page.png' });
```

Config example:

```ts
use: {
  screenshot: 'only-on-failure'
}
```

Useful when:
- expected message is not visible
- page layout is broken
- wrong page opened
- modal or error banner appears

Screenshot weakness:
- it only shows one moment
- it may not show what happened before the failure

That is why trace or video may be stronger for sequence problems.

## 4. Videos

Videos record the browser flow.

Config example:

```ts
use: {
  video: 'retain-on-failure'
}
```

Useful when:
- popup appears briefly
- animation or timing is important
- test fails after several UI steps
- you want to see the visible user journey

Video weakness:
- does not show locator internals as clearly as trace
- can take storage space

## 5. Headed mode

Headed mode opens the browser visibly while tests run.

```bash
npx.cmd playwright test --headed
```

Good for:
- first learning
- watching page flow
- seeing whether the test opens the expected page
- understanding popup or iframe behavior

Weakness:
- not ideal as the only debugging method
- CI usually runs headless

## 6. Inspector and debug mode

Playwright inspector lets you step through tests interactively.

Common command:

```bash
npx.cmd playwright test --debug
```

Useful when:
- you want to pause execution
- you want to inspect locators
- you want to understand step order slowly

Beginner idea:
- headed mode lets you watch
- debug mode lets you pause and inspect
- trace lets you review after the run

## 7. Useful debug lines

Read page title:

```ts
console.log(await page.title());
```

What it tells you:
- which page title is currently loaded

Read current URL:

```ts
console.log(page.url());
```

What it tells you:
- whether navigation or redirect happened

Read text:

```ts
console.log(await page.getByTestId('result-message').textContent());
```

What it tells you:
- what text is actually present in the target element

Count matching elements:

```ts
console.log(await page.locator('.product-card').count());
```

What it tells you:
- whether your selector finds expected number of elements

## 8. Common failure types

### Locator failure

Symptoms:
- element not found
- strict mode violation
- multiple elements matched

Check:
- is locator correct
- does the element exist
- does same text appear multiple times
- should you narrow search with chaining

### Timing failure

Symptoms:
- expected text not found in time
- URL did not change in time
- button did not become enabled

Check:
- are you asserting the correct final state
- is backend slow
- is there a spinner or delayed job
- do you need to wait for response or different UI state

### Context failure

Symptoms:
- element exists visually but Playwright cannot find it

Common causes:
- element is inside iframe
- action opened a new popup/tab
- test is still using old page

Check:
- should you use `frameLocator()`
- should you capture popup with `waitForEvent('popup')`

### Data failure

Symptoms:
- login fails
- expected row not found
- duplicate data error appears

Check:
- test data is valid
- data exists in environment
- API setup succeeded
- generated data is unique

### Product bug

Sometimes the test is correct and the application is broken.

Check:
- can you reproduce manually
- does screenshot or trace show real product issue
- is expected result aligned with requirement

## 9. Practical failure checklist

Before blaming Playwright, check:
- correct URL opened
- locator matches the right element
- element is not inside iframe
- popup/new tab was handled
- test data is valid
- API setup succeeded
- assertion checks the real expected behavior
- screenshot/trace shows the same failure
- product behavior is manually reproducible

## 10. Selenium vs Playwright debugging

In Selenium, debugging often depends heavily on:
- logs
- screenshots
- manual waits
- browser observation
- custom framework reporting

In Playwright, you get more built-in help:
- HTML report
- trace viewer
- screenshots
- videos
- inspector
- better error messages around locators and assertions

But the tester still needs debugging thinking.

Tools show evidence.
You still decide what the evidence means.

## How I use it

My normal debug order:
1. read the failure message
2. check the expected result in the test
3. open screenshot or trace
4. confirm URL and page state
5. verify locator quality
6. check iframe/popup/context
7. check test data or API setup
8. decide whether it is test issue or product bug

## Small examples

### Example 1: Screenshot after action

```ts
await page.getByRole('button', { name: 'Login' }).click();
await page.screenshot({ path: 'test-results/after-login-click.png' });
```

### Example 2: Check URL after navigation

```ts
await expect(page).toHaveURL(/dashboard/);
```

### Example 3: Print actual message

```ts
const message = await page.getByTestId('result-message').textContent();
console.log(`Actual message: ${message}`);
```

### Example 4: Count matching elements

```ts
const buttonCount = await page.getByRole('button', { name: 'Save' }).count();
console.log(`Save buttons found: ${buttonCount}`);
```

## Quick practice

1. What is the main purpose of Playwright trace?
2. What is the difference between screenshot and video?
3. Why is headed mode useful for beginners?
4. What does debug mode help you do?
5. Name three things you should check before blaming Playwright.
6. What is a context failure?
7. Why can duplicate test data cause UI test failure?
8. How is Playwright debugging stronger than basic Selenium debugging?

## Common mistakes

- Looking only at the error line and ignoring page state
- Adding hard waits without understanding the failure
- Not checking whether the test is on the right URL
- Forgetting iframe or popup context
- Assuming every failure is a Playwright problem
- Ignoring API setup failure before UI verification
- Collecting videos/traces for everything without thinking about storage in large suites

## Where used in SDET/AI

- flaky test analysis
- CI failure review
- interview explanation of Playwright strengths
- defect evidence collection
- faster root-cause analysis
