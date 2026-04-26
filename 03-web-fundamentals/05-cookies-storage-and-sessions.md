# Cookies, Storage, and Sessions

## What it is

These are common ways a web application stores state in or around the browser.

Simple beginner meaning of state:
- state means information the app wants to remember for the current user
- for example: logged-in status, selected language, cart items, theme, token, or temporary form draft

Without some kind of state, the website would behave like it is seeing the user for the first time on every request or every page load.

These concepts are related, but they are not the same thing:
- cookies are small pieces of data stored by the browser, often used in communication with the server
- local storage is browser-side storage that can keep data for longer
- session storage is browser-side storage meant for a shorter tab/session scope
- session is the broader app concept of one logged-in or active user interaction period

A simple way to think about them:
- cookie/local storage/session storage = places where data may be kept
- session = the user state or login context the app is trying to maintain

In real applications, these often work together.
For example:
- user logs in
- server creates auth/session state
- browser stores a related cookie or token
- later requests or page actions use that stored value to keep the user signed in

Important pieces:
- cookies
- local storage
- session storage
- server-side session concept

## Why it matters

This matters because login state, user preferences, tokens, and temporary app data often depend on these mechanisms.

A tester needs this to understand:
- why a user stays logged in
- why a user logs out after closing the browser
- why one tab behaves differently from another
- where app state can be inspected in DevTools

## How it works

### Cookie

A cookie is small data sent by a server and stored by the browser.

Browsers often send matching cookies back to the server in future requests.

JavaScript can also read and write some cookies by using `document.cookie`.

Example:

```javascript
document.cookie = "theme=dark";
console.log(document.cookie);
```

Typical use:
- session id
- auth-related state
- preference values

Simple example:

```text
Set-Cookie: session_id=abc123
```

Important beginner ideas:
- cookies are tied to domain/path rules
- some cookies expire later
- some are session cookies and disappear when the browser session ends
- many auth flows depend on cookies
- JavaScript cannot read `HttpOnly` cookies, even though the browser can still send them to the server

### Local storage

Local storage is browser-side key-value storage.

Useful beginner properties:
- stays available even after refresh
- usually stays after closing and reopening the browser
- belongs to that website origin
- JavaScript can read and write it

Example:

```javascript
localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme");
```

### Session storage

Session storage is also browser-side key-value storage, but it is more temporary.

Useful beginner properties:
- tied to the browser tab or session context
- usually cleared when that tab or session ends
- JavaScript can read and write it

Example:

```javascript
sessionStorage.setItem("draft", "hello");
const draft = sessionStorage.getItem("draft");
```

### Cookie vs local storage vs session storage

Simple mental model:
- cookie -> often sent to server automatically
- local storage -> browser-side data that stays longer
- session storage -> browser-side data for the current tab/session

### Session concept

A session is the server or application concept of one active user interaction window.

Common beginner flow:
1. user logs in
2. server creates or validates session/auth state
3. browser stores related cookie or token
4. later requests use that state
5. logout or expiry ends the session

## How I use it

When login or state issues happen, I check:
- cookie present or missing
- token stored in browser storage
- storage value changed after login
- storage cleared after logout
- different behavior across tabs or refresh

## Small examples

### Example 1: Save user preference

```javascript
localStorage.setItem("language", "en");
```

### Example 2: Temporary draft

```javascript
sessionStorage.setItem("searchDraft", "laptop");
```

### Example 3: Read cookie text

```javascript
console.log(document.cookie);
```

## Quick practice

1. Explain cookie in simple words.
2. Which one is usually sent to the server automatically: cookie or local storage?
3. Which one is better for longer-lived browser-side preference data?
4. Which one is usually limited to the current tab/session?
5. After logout, what storage-related checks would you do in DevTools?
6. Why can two tabs behave differently when session storage is used?

## Common mistakes

- Thinking cookies and local storage are the same
- Forgetting that local storage is browser-side and not automatically sent like cookies
- Not checking whether logout actually clears browser state
- Assuming all login systems use the same storage approach

## Where used in SDET/AI

- login debugging
- auth/session validation
- environment and preference checks
- browser state reset between tests
