# JavaScript Basics and DOM

## What it is

JavaScript adds behavior to web pages.

Interview definition:
- DOM stands for Document Object Model.
- It is the browser's object-based representation of the web page, where HTML elements are treated as nodes and objects that JavaScript can read, update, add, or remove.

It can:
- respond to clicks
- validate forms
- update text
- add or remove elements
- call backend APIs
- store browser-side data

## Why it matters

Modern web pages are not just static HTML. JavaScript often changes the page after it loads.

If you do not know this, you may get confused by:
- elements appearing late
- text changing after a click
- values being filled automatically
- stale locators after re-render

## How it works

JavaScript runs in the browser.

Simple example:

```html
<button id="status-btn">Check</button>
<p id="status-text">Pending</p>
```

```javascript
const button = document.querySelector("#status-btn");
const statusText = document.querySelector("#status-text");

button.addEventListener("click", () => {
  statusText.textContent = "Completed";
});
```

What happens:
- JavaScript finds the button
- JavaScript waits for a click event
- when clicked, JavaScript changes the paragraph text

### Important beginner DOM methods

#### What `document.querySelector()` exactly is

`document.querySelector()` is a JavaScript DOM method.

It means:
- `document` = the current web page
- `querySelector()` = search the page using a CSS selector

Basic syntax:

```javascript
document.querySelector("selector")
```

Example:

```javascript
document.querySelector("#email");
```

This tells JavaScript:
- go to the current page
- look for an element matching `#email`
- return the first matching element

If nothing matches, it returns `null`.

Why we need it:
- JavaScript must first find an element before it can read it or change it
- without finding the element, JavaScript cannot update text, fill values, add classes, or attach events
- it is one of the most common ways frontend code connects logic to page elements

Important note:
- `querySelector()` is a JavaScript DOM method, but the selector you pass into it must use CSS selector syntax

Why it matters for testers:
- many UI changes happen only after JavaScript finds an element and updates it
- if you understand `querySelector()`, it becomes easier to debug why text changed, why a button click worked, or why a validation message appeared
- it also helps you understand that JavaScript often uses the same CSS selector ideas that Selenium and Playwright use for locators

Simple comparison:

```javascript
document.querySelector("#login-button");
```

```java
driver.findElement(By.cssSelector("#login-button"));
```

```javascript
await page.locator("#login-button").click();
```

These are not identical APIs, but the selector idea is the same: identify the element first, then do something with it.

Find one element:

```javascript
document.querySelector("#email");
```

This returns the first matching element only.

Find many elements:

```javascript
document.querySelectorAll(".menu-item");
```

This returns all matching elements, not just the first one.
The result is a `NodeList`, which is a collection-like object containing the matched DOM elements.

Read or update text:

```javascript
const statusText = document.querySelector("#status-text");
statusText.textContent = "Success";
```

Here `statusText` is a variable holding the element returned by `document.querySelector("#status-text")`.

Read or update input value:

```javascript
const emailInput = document.querySelector("#email");
emailInput.value = "sumit@example.com";
```

Add or remove class:

```javascript
const message = document.querySelector("#message");
message.classList.add("error");
message.classList.remove("hidden");
```

Here `message` is the element we want to update by adding or removing CSS classes.

Create a new element:

```javascript
const item = document.createElement("li");
item.textContent = "New result";
```

### Event basics

An event is something that happens in the page, for example:
- click
- input
- change
- submit
- keydown

Example:

```javascript
form.addEventListener("submit", (event) => {
  event.preventDefault();
});
```

`event.preventDefault()` stops the browser's default form submission so JavaScript can handle it first.

### JavaScript can change the page after load

```javascript
setTimeout(() => {
  statusText.textContent = "Loaded after 2 seconds";
}, 2000);
```

This is one of the main reasons waits exist in UI automation.

## How I use it

I do not need to become a frontend developer here. I mainly need to understand:
- what JavaScript changed
- which event triggered the change
- whether the page updated immediately or later
- whether my automation should wait for text, state, or visibility
- which element JavaScript first found using methods like `querySelector()`

## Small examples

### Example 1: Update a class after validation

```javascript
const passwordField = document.querySelector("#password");

if (passwordField.value.length < 8) {
  passwordField.classList.add("invalid");
}
```

### Example 2: Add a new result row

```javascript
const list = document.querySelector("#results");
const item = document.createElement("li");
item.textContent = "Search test passed";
list.appendChild(item);
```

### Example 3: Read many matching elements

```javascript
const menuItems = document.querySelectorAll(".menu-item");
console.log(menuItems.length);
```

### Example 4: Find one element, then update it

```javascript
const message = document.querySelector("#message");
message.textContent = "Login successful";
```

JavaScript first finds the element, then changes its text.

## Quick practice

1. What does `querySelector()` return?
2. What is the difference between `querySelector()` and `querySelectorAll()`?
3. Write one line that changes text inside an element with id `message`.
4. Write one line that sets the value of an input with id `email`.
5. Explain what an event listener does.
6. Why can `setTimeout()` create wait problems in automation?
7. Why must JavaScript usually find an element first before changing it?
8. What does `document` mean in `document.querySelector()`?

## Common mistakes

- Thinking page content always comes from static HTML only
- Forgetting that JavaScript can change class, text, and visibility
- Assuming the page is ready just because the first screen is visible
- Not realizing that repeated DOM updates can replace old elements
- Seeing `querySelector()` code but not realizing it is just JavaScript's way of finding an element in the page
- Forgetting that `querySelector()` returns only the first match and can return `null`

## Where used in SDET/AI

- UI state changes
- dynamic validation messages
- delayed result loading
- debugging flaky UI tests
- understanding frontend console errors
