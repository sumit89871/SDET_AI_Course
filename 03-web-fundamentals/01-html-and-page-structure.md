# HTML and Page Structure

## What it is

HTML is the structure of a web page. It tells the browser what the page contains:
- headings
- paragraphs
- links
- buttons
- input fields
- tables
- forms

## Why it matters

Automation tools usually locate elements that came from HTML.

If you cannot read simple HTML, these common tasks become harder:
- finding the right locator
- understanding why multiple elements match
- understanding form fields and buttons
- debugging page structure in DevTools

## How it works

HTML is made of elements. Most elements have:
- an opening tag
- content
- a closing tag

Example:

```html
<h1>Login Page</h1>
```

Here:
- `h1` is the tag name
- `Login Page` is the content

Some elements also have attributes:

```html
<input id="email" name="userEmail" type="email" placeholder="Enter email">
```

Important beginner attributes:
- `id` -> should be unique on the page
- `class` -> group label used often for styling and locators
- `name` -> common in forms
- `type` -> tells what kind of input it is
- `value` -> current or default value
- `href` -> target URL for a link
- `src` -> source file for image or script
- `data-*` -> custom attributes often used for testing

### Common HTML tags testers should know

```html
<h1>Heading</h1>
<p>Paragraph</p>
<a href="/profile">Profile</a>
<button type="button">Save</button>
<input type="text" id="username">
<div class="card">Box or container</div>
<span>Status</span>
<form>
  <label for="password">Password</label>
  <input id="password" type="password">
</form>
<table>
  <tr>
    <th>Name</th>
    <th>Status</th>
  </tr>
  <tr>
    <td>Login</td>
    <td>Passed</td>
  </tr>
</table>
```

### Parent, child, and sibling

HTML elements form a tree.

```html
<div class="card">
  <h2>Order</h2>
  <button>Pay</button>
</div>
```

In this example:
- `div` is the parent
- `h2` and `button` are children
- `h2` and `button` are siblings

This matters because many locators depend on structure.

### Forms

Forms are very common in UI testing.

```html
<form id="login-form">
  <input name="email" type="email">
  <input name="password" type="password">
  <button type="submit">Login</button>
</form>
```

Useful beginner points:
- input fields store values
- submit buttons send form data
- labels help identify fields
- validation messages often appear near the form

## How I use it

When I inspect a page, I look for:
- which tag the element uses
- whether it has stable `id`, `name`, or `data-testid`
- whether there are many similar elements
- whether the target is inside a form, table, modal, or list

Good beginner locator clue order:
- stable test attribute
- unique `id`
- meaningful `name`
- visible text
- CSS structure only if needed

## Small examples

### Example 1: Button with attributes

```html
<button id="save-btn" class="primary-btn" data-testid="save-button">
  Save
</button>
```

This button can be identified by:
- tag: `button`
- id: `save-btn`
- class: `primary-btn`
- custom attribute: `data-testid="save-button"`
- text: `Save`

### Example 2: Simple login section

```html
<div class="login-box">
  <label for="email">Email</label>
  <input id="email" name="email" type="email">

  <label for="password">Password</label>
  <input id="password" name="password" type="password">

  <button type="submit">Login</button>
</div>
```

### Example 3: Repeated items

```html
<ul>
  <li class="menu-item">Home</li>
  <li class="menu-item">Orders</li>
  <li class="menu-item">Profile</li>
</ul>
```

`class="menu-item"` is not unique here. You need text or position or a better attribute.

## Quick practice

1. Write one line explaining the difference between a tag and an attribute.
2. Create an HTML input element with `id`, `name`, and `type`.
3. Create a button with a `data-testid` attribute.
4. In a form, which element usually submits the data?
5. Explain parent, child, and sibling using one HTML example.
6. Why is `id` often easier to use than `class`?

## Common mistakes

- Thinking HTML and DOM are always exactly the same at every moment
- Using `class` as if it must be unique
- Ignoring useful attributes like `name` and `data-*`
- Looking only at visible text and not at structure
- Not noticing repeated elements in tables, cards, and lists

## Where used in SDET/AI

- UI locators
- form automation
- page structure understanding
- accessibility-aware inspection
- browser debugging before writing tests
