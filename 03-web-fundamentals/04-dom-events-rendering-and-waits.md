# DOM, Events, Rendering, and Waits

## What it is

This topic connects the main moving parts of a browser page:
- DOM
- CSS
- events
- rendering
- delayed updates

## Why it matters

This is the topic that reduces the most Selenium and Playwright confusion.

A lot of flaky UI automation happens because:
- the element exists later than expected
- the page re-renders after a click
- text changes after an API response
- a locator finds an old element
- a test acts before the page is ready

## How it works

### DOM

DOM means Document Object Model.

Think of it as the browser's live tree representation of the page. It is the structure JavaScript can read and change.

Important beginner point:
- initial HTML is what the browser receives
- live DOM is what the browser currently has after JavaScript updates

These can be different.

### Rendering

Very simplified flow:
1. browser reads HTML
2. browser builds the DOM
3. browser reads CSS
4. browser calculates layout and visual style
5. browser draws the page
6. JavaScript may update the DOM later
7. browser renders again

You do not need deep browser internals here. You just need the practical idea:
- pages can change after load
- visible content may depend on JavaScript timing

### Events

Events are user or browser actions that trigger logic.

Common examples:
- click on button
- typing in input
- selecting dropdown value
- page load finishing

Example flow:
1. user clicks `Login`
2. click event fires
3. JavaScript validates input
4. request may be sent
5. loading spinner appears
6. response returns
7. DOM updates with success or error

### Why waits are needed

A test may try to do this too early:
- click a button before it becomes clickable
- read text before it updates
- search for an element before JavaScript adds it

Simple delayed content example:

```javascript
setTimeout(() => {
  document.querySelector("#result").textContent = "Data loaded";
}, 2000);
```

If a test checks the text immediately, it may fail.

### Typical wait situations

- wait for element to appear
- wait for element to become visible
- wait for button to become enabled
- wait for text to change
- wait for loading spinner to disappear
- wait for URL or network-driven state change

### Why page source can confuse beginners

Sometimes:
- browser DevTools shows updated DOM
- original page source does not show that update

That usually means JavaScript changed the page after initial load.

## How I use it

When a UI test fails, I ask:
- was the target element present yet
- was it visible
- was it enabled
- did JavaScript update the DOM after my locator ran
- did the page re-render and replace the element

This helps me choose the right wait instead of randomly adding sleep.

## Small examples

### Example 1: Click changes text

```javascript
document.querySelector("#save-btn").addEventListener("click", () => {
  document.querySelector("#message").textContent = "Saved";
});
```

### Example 2: Delayed result

```javascript
setTimeout(() => {
  document.querySelector("#status").classList.remove("hidden");
}, 1500);
```

### Example 3: Re-render idea

If a framework removes an old button and inserts a new one, your old element reference may no longer be useful.

## Quick practice

1. Explain DOM in one or two lines.
2. Explain why the live DOM can differ from original HTML.
3. Give one example of a user event and one example of a browser-triggered update.
4. Why is `sleep(5)` usually weaker than waiting for a specific condition?
5. Name three situations where a UI test should wait.
6. Explain why a page can look loaded but still not be ready for a test action.

## Common mistakes

- Using fixed sleep instead of waiting for a meaningful condition
- Assuming visible page means finished page
- Ignoring re-render after click or input
- Thinking a missing locator always means wrong selector
- Not checking whether the element is present but hidden

## Where used in SDET/AI

- Selenium waits
- Playwright auto-wait understanding
- flaky test debugging
- SPA behavior understanding
- frontend timing issue analysis
