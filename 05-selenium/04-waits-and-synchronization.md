# Waits and Synchronization

## What it is

Waits help Selenium act at the right time.

In modern web apps, the page may:
- render late
- fetch data after load
- show a spinner first
- enable a button only after validation

If Selenium acts too early, the test becomes unstable.

## Why it matters

Many beginners think the locator is wrong when the real problem is timing.

Common symptoms:
- element not found
- element not clickable
- text still old
- test passes sometimes and fails sometimes

## How it works

### Main wait types in beginner-friendly order

At a practical beginner level, you should know these wait types:
- hard wait or fixed wait -> `Thread.sleep(...)`
- implicit wait
- explicit wait
- fluent wait

Important:
- `Thread.sleep()` is a Java wait, not a Selenium wait
- implicit wait and explicit wait are the two most commonly discussed Selenium waits at beginner level
- fluent wait is a more customizable form of explicit waiting

### Hard wait or fixed wait

Hard wait means your code pauses for a fixed amount of time no matter what.

```java
Thread.sleep(5000);
```

This means:
- stop the program for 5 seconds
- do not check whether the page became ready earlier
- continue only after the full wait is over

So this is simple, but usually weaker and slower.

### Implicit wait

Implicit wait tells Selenium to keep checking for an element for a certain time before failing.

```java
driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(5));
```

Simple idea:
- if the element appears within 5 seconds, Selenium continues
- if not, Selenium fails after waiting

This is easy to start with, but it is not the best tool for every situation.

### Explicit wait

Explicit wait waits for a specific condition.

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement loginButton = wait.until(
    ExpectedConditions.elementToBeClickable(By.id("login-button"))
);
```

This is usually stronger because you are waiting for something meaningful, not just "some time."

### Implicit wait vs explicit wait

Both use time, but they are not waiting in the same way.

Simple difference:
- implicit wait = "try finding the element for some time"
- explicit wait = "wait for this exact condition for some time"

Example thinking:

- implicit wait asks:
  - can Selenium find this element within 10 seconds

- explicit wait asks:
  - can this button become clickable within 10 seconds
  - can this text appear within 10 seconds
  - can this alert appear within 10 seconds

That is why explicit wait is usually more useful in real UI automation.

### Fluent wait

Fluent wait is a more customizable wait.

It lets you control things like:
- total timeout
- how often Selenium should check
- which exceptions to ignore while waiting

Simple beginner understanding:
- implicit wait = general element-finding wait
- explicit wait = condition-based wait
- fluent wait = explicit wait with more control

You do not need to start with fluent wait on day one, but you should know it exists.

### Beginner-friendly fluent wait example

```java
Wait<WebDriver> wait = new FluentWait<>(driver)
    .withTimeout(Duration.ofSeconds(10))
    .pollingEvery(Duration.ofSeconds(2))
    .ignoring(NoSuchElementException.class);

WebElement loginButton = wait.until(
    webDriver -> webDriver.findElement(By.id("login-button"))
);
```

What this means:
- wait up to 10 seconds
- check every 2 seconds instead of checking continuously
- if the element is not found at first, do not fail immediately
- continue trying until the element is found or time runs out

Simple use case:
- when an element appears late
- and you want more control over retry behavior than a normal explicit wait example

Beginner takeaway:
- explicit wait is usually enough for most daily Selenium work
- fluent wait is useful when you want to control polling time and ignored exceptions more clearly

### Quick comparison table

| Wait type | What it waits for | Good for | Weak point |
| --- | --- | --- | --- |
| Hard wait / `Thread.sleep()` | Nothing specific, just fixed time | very temporary pause while debugging | always waits full time and makes tests slower |
| Implicit wait | element finding | simple beginner setup when elements load a bit late | does not clearly handle many specific page states |
| Explicit wait | one specific condition | clickable element, visible text, alert, URL change, spinner disappear | needs you to choose the correct condition |
| Fluent wait | specific condition with custom polling and ignored exceptions | cases where default explicit wait behavior is not enough | more advanced and not usually needed on day one |

### Common expected conditions

`ExpectedConditions` is a Selenium class that gives ready-made wait conditions.

Simple beginner understanding:
- `ExpectedConditions` tells Selenium what to wait for
- it is mainly used with explicit wait
- it can also be used with fluent wait
- it is not used with implicit wait

Why it is mostly linked with explicit wait:
- implicit wait does not ask for a specific condition
- explicit wait does ask for a specific condition like visible, clickable, or alert present

```java
ExpectedConditions.presenceOfElementLocated(By.id("email"));
ExpectedConditions.visibilityOfElementLocated(By.id("success-message"));
ExpectedConditions.elementToBeClickable(By.id("submit-button"));
ExpectedConditions.textToBePresentInElementLocated(By.id("status"), "Completed");
ExpectedConditions.alertIsPresent();
```

What each one means:
- `presenceOfElementLocated(...)` -> waits until the element exists in the DOM. It does not require the element to be visible on the UI.
- `visibilityOfElementLocated(...)` -> waits until the element exists in the DOM and is visible on the UI. So this is a stricter check than presence.
- `elementToBeClickable(...)` -> waits until the element is visible and enabled for clicking. Useful before clicking buttons, links, or controls that appear first but become usable later.
- `textToBePresentInElementLocated(...)` -> waits until specific text appears inside an element. Useful after actions like login, save, status update, or message refresh.
- `alertIsPresent()` -> waits until a browser alert appears. Useful before switching to the alert and accepting, dismissing, or reading its text.

Simple difference:
- presence = element exists in DOM
- visibility = element exists in DOM and is visible on the UI
- clickable = element is visible and enabled for click

Quick example:

```html
<div id="message" style="display: none;">Login successful</div>
```

In this case:
- the element is present in the DOM
- the element is not visible on the UI

So:
- `presenceOfElementLocated(By.id("message"))` can pass
- `visibilityOfElementLocated(By.id("message"))` will wait until the element becomes visible

### Why `sleep()` is weaker

```java
Thread.sleep(5000);
```

`Thread.sleep(5000)` always waits 5 seconds:
- even if the page became ready in 1 second
- and it still fails if the page takes longer than expected

So fixed sleep is slower and often less stable than explicit wait.

### One practical example

Suppose a login button is already present in the DOM, but it stays disabled for 3 seconds.

If you use only implicit wait:
- Selenium may find the button immediately
- but the button may still not be clickable
- the next click step can fail

If you use explicit wait with `elementToBeClickable(...)`:
- Selenium waits for the button to become clickable
- then continues more safely

That is the real reason explicit wait is usually preferred.

## How I use it

I ask: what exactly am I waiting for?

Examples:
- before typing -> wait for input visible
- before click -> wait for element clickable
- after submit -> wait for success text, URL change, or spinner disappearance

## Small examples

### Example 1: Wait for visible input

```java
WebElement emailInput = new WebDriverWait(driver, Duration.ofSeconds(10)).until(
    ExpectedConditions.visibilityOfElementLocated(By.id("email"))
);
emailInput.sendKeys("user@test.com");
```

### Example 2: Wait for status text change

```java
new WebDriverWait(driver, Duration.ofSeconds(10)).until(
    ExpectedConditions.textToBePresentInElementLocated(By.id("status"), "Success")
);
```

### Example 3: Wait for alert

```java
new WebDriverWait(driver, Duration.ofSeconds(10)).until(ExpectedConditions.alertIsPresent());
Alert alert = driver.switchTo().alert();
System.out.println(alert.getText());
```

## Quick practice

1. Why are waits needed in Selenium?
2. What is the difference between implicit wait and explicit wait?
3. Is `Thread.sleep()` an implicit wait? Why or why not?
4. Why is `Thread.sleep()` usually weaker than explicit wait?
5. What is the difference between presence and visibility?
6. If a button exists but cannot be clicked yet, which condition is stronger than presence?
7. What is fluent wait in simple words?

## Common mistakes

- Adding `Thread.sleep()` everywhere instead of understanding page conditions
- Waiting for presence when visibility is actually required
- Waiting for an element before navigation has even reached the correct page
- Mixing waits without understanding what each one does

## Where used in SDET/AI

- dynamic page automation
- flaky test reduction
- CI failure debugging
- interview questions about synchronization
