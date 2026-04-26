# Browser DevTools for Testers

## What it is

DevTools is the browser's built-in inspection and debugging toolset.

For beginners, the most useful tabs are:
- Elements
- Console
- Network
- Application

Also useful after the basics:
- Sources

## Why it matters

DevTools is one of the fastest ways to understand:
- what element you are automating
- whether an element is hidden
- what request failed
- where cookies or storage values are stored
- what JavaScript error happened

Without DevTools, beginners often guess. With DevTools, you can inspect the actual page state.

## How it works

### Elements tab

Use it to inspect:
- HTML structure
- classes and attributes
- live DOM changes
- applied CSS rules

Good beginner uses:
- right-click element -> Inspect
- check `id`, `class`, `name`, text, and parent structure
- see if a hidden class is applied

### Console tab

Use it to:
- see JavaScript errors
- run small DOM queries
- print values

Examples:

```javascript
document.querySelector("#login-button")
document.querySelectorAll(".menu-item").length
localStorage.getItem("theme")
document.cookie
```

If the console shows red errors, a frontend problem may exist even before automation is written.

### Network tab

Use it to inspect:
- requests and responses
- status codes
- headers
- payload timing
- failed API calls

Good beginner checks:
- did the click trigger a request
- what status code came back
- was the response slow
- did the request fail with `4xx` or `5xx`

### Application tab

Use it to inspect:
- cookies
- local storage
- session storage

This is the easiest place to verify whether login or state data is really stored.

### Sources tab

Use it to inspect:
- JavaScript files loaded in the page
- frontend code that runs after clicks, input, or page load
- breakpoints and paused execution

Why it matters for SDETs:
- helps trace which JavaScript is changing the DOM
- helps debug why a click does not produce the expected result
- helps understand delayed rendering and event-based page updates

Beginner priority note:
- learn Elements, Console, Network, and Application first
- then use Sources when you need deeper frontend debugging

## How I use it

My simple debugging path is:
1. Elements -> inspect the target element
2. Console -> check quick DOM queries or errors
3. Network -> confirm request and response
4. Application -> inspect storage or cookie state
5. Sources -> inspect frontend code flow when behavior is still unclear

## Small examples

### Example 1: Inspect a hidden message

Open Elements and check whether:
- the element exists
- it has a hidden class
- CSS applied `display: none`

### Example 2: Check if a click triggered an API call

Open Network, click the button, and look for:
- request name
- method
- status code
- response timing

### Example 3: Check login state

Open Application and inspect:
- cookies
- local storage keys
- session storage keys

### Example 4: Trace a frontend click issue

Open Sources when:
- the button is present
- no obvious console error explains the issue
- you want to see which JavaScript file or function runs after the click

## Quick practice

1. Which DevTools tab helps you inspect HTML and CSS?
2. Which tab helps you inspect requests and status codes?
3. Which tab helps you inspect cookies and browser storage?
4. Write one console query to count elements with class `product-card`.
5. If a button click does nothing, which two DevTools tabs would you check first?
6. If an element exists but is not visible, where would you inspect that?
7. Which DevTools tab helps inspect JavaScript files and breakpoints?

## Common mistakes

- Looking only at page appearance and not inspecting the DOM
- Ignoring console errors
- Not checking whether a failed UI step actually depends on a failed network call
- Forgetting Application tab when debugging login state
- Thinking Sources tab is not useful for SDETs just because it is more advanced than the first four tabs

## Where used in SDET/AI

- locator building
- wait issue diagnosis
- frontend and API debugging together
- state and auth inspection
- interview demos and debugging discussions
- tracing frontend JavaScript behavior with breakpoints when needed

## Common commands and actions in DevTools

These are not things you must memorize on day one, but they are very useful in real testing work.

### Elements tab

Common actions:
- right-click an element in the page -> `Inspect`
- use the element picker icon to select an element from the page
- check `id`, `class`, `name`, text, and parent-child structure
- check whether a class like `hidden`, `disabled`, or `error` is present
- review applied CSS such as `display: none`, `visibility: hidden`, or `opacity`

Useful tester idea:
- if an element is present in DOM but not visible on screen, inspect it in Elements first

### Console tab

Common commands:

```javascript
document.querySelector("#login-button") // finds the first element matching this CSS selector
document.querySelectorAll(".menu-item") // finds all matching elements and returns a NodeList
document.querySelectorAll(".menu-item").length // gives the count of matching elements
document.cookie // shows cookies accessible to JavaScript
localStorage.getItem("theme") // reads the value stored for key "theme" in local storage
sessionStorage.getItem("draft") // reads the value stored for key "draft" in session storage
```

Useful shortcuts:

```javascript
$0 // gives the element currently selected in the Elements tab
$("button") // finds the first element matching this CSS selector
$$(".menu-item") // finds all elements matching this CSS selector
$x("//button[@id='login-button']") // finds elements matching this XPath
```

Useful tester idea:
- Console is one of the fastest places to test whether your CSS selector or XPath matches the element you expect

### Network tab

Common actions:
- refresh the page while Network is open to capture requests
- click a UI action and see whether a request appears
- inspect request `Headers`, `Payload`, `Preview`, and `Response`
- check status code like `200`, `400`, `401`, `403`, `404`, `500`
- use filter text to find one request quickly
- use `Fetch/XHR` filter when checking API calls triggered from the page

Useful tester idea:
- if UI behavior looks wrong, confirm whether the backend request failed before blaming the locator or automation wait

### Application tab

Common actions:
- open `Cookies` to inspect stored cookie values
- open `Local Storage` to inspect browser-side persistent data
- open `Session Storage` to inspect tab/session-scoped data
- verify whether data appears after login
- verify whether data is cleared after logout

Useful tester idea:
- this tab is one of the best places to confirm whether login state is really stored or not

### Sources tab

Common actions:
- open loaded JavaScript files
- search inside files for text, function names, or validation messages
- set breakpoints on lines of JavaScript
- reload or click again to pause code execution at the breakpoint
- inspect call flow when a click or input triggers unexpected behavior

Useful tester idea:
- you may not use Sources every day, but it becomes very helpful when page behavior depends on JavaScript timing or event flow
