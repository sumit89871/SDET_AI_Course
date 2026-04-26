# Implementation Notes

## What is built

A small static demo page that shows:
- HTML structure with forms, lists, and buttons
- CSS classes and visibility changes
- JavaScript DOM updates
- delayed rendering
- local storage and session storage usage
- cookie creation in the browser

## Why it matters

It turns the module concepts into one small page you can inspect in DevTools instead of learning only from notes.

## How to run

From repo root:

```powershell
cd .\03-web-fundamentals\implementation
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/demo-page.html
```

Running it through a local HTTP server is better than opening the file directly because storage and cookie behavior is easier to observe consistently.

## How to modify

- change the button text and classes
- change the delay time in `app.js`
- add new result items
- clear or rename storage keys
- add one more form field and inspect it in DevTools
