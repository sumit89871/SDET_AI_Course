# Cheatsheet

## HTML

- HTML = page structure
- tag = element type like `button`, `input`, `div`
- attribute = extra info like `id`, `class`, `name`, `type`
- parent/child structure matters for locators
- forms usually contain inputs, labels, and submit buttons

## CSS

- CSS = page look and layout
- `#id` -> id selector
- `.class` -> class selector
- `tag` -> tag selector
- `[attr=\"value\"]` -> attribute selector
- `.card button` -> any button inside `.card`
- `.card > button` -> direct child button only
- `display: none` hides and removes layout space
- `visibility: hidden` hides but keeps layout space

## JavaScript and DOM

- JavaScript = page behavior
- DOM = browser's live page tree
- `querySelector()` finds first match
- `querySelectorAll()` finds all matches
- `textContent` updates text
- `value` reads or updates input value
- `classList.add()` and `classList.remove()` change classes
- events include `click`, `input`, `change`, `submit`

## Rendering and waits

- page can update after initial load
- live DOM can differ from original HTML
- wait for meaningful conditions, not random sleep
- common waits:
  - element appears
  - element visible
  - element enabled
  - text changes
  - spinner disappears

## Storage

- cookie -> often sent to server automatically
- local storage -> browser-side, lasts longer
- session storage -> browser-side, usually current tab/session
- inspect cookies and storage in DevTools Application tab

## DevTools

- Elements -> inspect HTML, attributes, CSS
- Console -> run small queries, view errors
- Network -> inspect requests, responses, timing
- Application -> inspect cookies, local storage, session storage
- Sources -> inspect JavaScript files and debug execution flow with breakpoints
