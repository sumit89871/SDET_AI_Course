# Flaky Tests, Debugging, and Good Practices

## What it is

A flaky test is a test that sometimes passes and sometimes fails without a real product change.

That means the test is unreliable.

## Why it matters

Flaky automation creates two major problems:
- false failures waste debugging time
- teams stop trusting the test suite

In interviews, you are often asked not only "how to automate" but also "how to keep tests stable."

## How it works

### Common causes of flaky Selenium tests

This section tells you why tests become unstable in the first place.

1. weak locators
2. missing or wrong waits
3. shared test data
4. dependency on execution order
5. stale browser state like reused sessions or leftover cookies
6. dynamic elements changing after the page loads
7. test environment slowness
8. trying to click hidden or overlapping elements

### What good Selenium practice looks like

This section tells you what habits make Selenium tests more stable.

- use stable locators
- wait for meaningful conditions
- keep tests independent
- use clean test data
- close sessions properly
- keep test steps readable
- verify the right thing, not just any thing

### Debugging flow for beginners

This section gives you a simple order to investigate a failure instead of guessing randomly.

If a test fails, ask:
1. did the page open correctly
2. is the locator correct in the current DOM
3. is the element present but not visible
4. is the element visible but not clickable yet
5. did the page state change after a click or input
6. am I in the right window or frame
7. is the failure real or just timing-related

### Useful Selenium methods while debugging

This section shows small methods that help you inspect the real browser state while debugging.

```java
System.out.println(driver.getTitle());
System.out.println(driver.getCurrentUrl());
System.out.println(element.getText());
System.out.println(element.getAttribute("value"));
```

These help you confirm what the browser state actually is.

What each command does:
- `driver.getTitle()` -> prints the current page title. Useful to confirm that Selenium is on the correct page.
- `driver.getCurrentUrl()` -> prints the current page URL. Useful to confirm navigation, redirect, or wrong-page issues.
- `element.getText()` -> prints the visible text of that element. Useful when checking messages, labels, headings, or button text.
- `element.getAttribute("value")` -> prints the value stored in that element's `value` attribute. Useful for inputs, text boxes, or fields where typed text may not appear as normal visible text.

### Simple structure practices

This section shows small code-organization habits that reduce flaky behavior and make debugging easier.

At beginner level, even before full framework design, keep your code cleaner by:
- storing locators in one place when possible
- using small helper methods
- keeping waits close to important interactions
- using clear assertion messages

### Quick flaky test checklist before blaming Selenium

This section gives you a fast first-check list when a test fails randomly.

Ask these questions:
1. is the locator strong and correct
2. is the wait correct for the actual page state
3. is Selenium in the correct window, frame, or alert context
4. is the test data clean and independent
5. is browser state from an earlier test affecting this one
6. is the environment slow or unstable
7. am I verifying the real expected result, not only the action

## How I use it

I treat Selenium stability as a design problem, not just a rerun problem. If a test fails twice for timing, I do not add random sleep first. I inspect locator strength, page readiness, and the real expected condition.

## Small examples

### Example 1: Weak locator

This example shows a locator style that is likely to break.

```java
driver.findElement(By.xpath("/html/body/div[3]/div[2]/button[1]"));
```

This is fragile because layout changes can break it.

### Example 2: Stronger locator

This example shows a cleaner locator choice that is easier to maintain.

```java
driver.findElement(By.cssSelector("[data-testid='checkout-button']"));
```

This is clearer and often more stable.

### Example 3: Better wait choice

This example shows a more stable wait choice than guessing with sleep.

```java
new WebDriverWait(driver, Duration.ofSeconds(10)).until(
    ExpectedConditions.visibilityOfElementLocated(By.id("success-message"))
);
```

This is better than sleeping and hoping.

## Quick practice

1. What is a flaky test?
2. Name five common reasons Selenium tests become flaky.
3. Why do weak locators create instability?
4. Why is independent test data important?
5. If a test fails only in CI, what timing or environment questions should you ask first?

## Common mistakes

- rerunning failures without understanding them
- adding long `sleep()` everywhere
- building tests that depend on previous tests
- verifying only that a click happened, not that the expected result happened

## Where used in SDET/AI

- regression suite stability
- CI troubleshooting
- code review discussions
- interview questions on flaky UI automation
