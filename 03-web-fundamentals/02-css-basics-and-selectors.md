# CSS Basics and Selectors

## What it is

CSS controls how a page looks:
- colors
- spacing
- fonts
- layout
- visibility

For testers, the most important CSS knowledge is selector basics and understanding when CSS hides or changes an element.

## Why it matters

CSS matters in testing because:
- CSS selectors are used in locators
- an element can exist in the DOM but still be hidden
- classes often change after user actions
- bad CSS can break layout even when business logic works

## How it works

A CSS rule usually looks like this:

```css
.primary-btn {
  background: blue;
  color: white;
}
```

Here:
- `.primary-btn` is the selector
- everything inside `{}` is the style rule

### Common selector types

Tag selector:

```css
button {
  padding: 8px;
}
```

How this selector is used in automation:

```java
driver.findElement(By.cssSelector("button"));
```

```javascript
await page.locator("button").click();
```

This matches all `button` elements, so it is usually too broad unless the page has only one relevant button.

Class selector:

```css
.error-message {
  color: red;
}
```

How this selector is used in automation:

```java
driver.findElement(By.cssSelector(".error-message"));
```

```javascript
await page.locator(".error-message").textContent();
```

This is common, but remember that many elements can share the same class.

ID selector:

```css
#login-form {
  border: 1px solid gray;
}
```

How this selector is used in automation:

```java
driver.findElement(By.cssSelector("#login-form"));
```

```javascript
await page.locator("#login-form").isVisible();
```

An id is usually meant to be unique on the page, so id selectors are often more stable than tag or class selectors.

Attribute selector:

```css
input[type="email"] {
  border-color: green;
}
```

How this selector is used in automation:

```java
driver.findElement(By.cssSelector("input[type='email']"));
```

```javascript
await page.locator("input[type='email']").fill("user@example.com");
```

This is very useful when an element has a stable attribute like `type`, `name`, `placeholder`, `data-testid`, or `role`.

Descendant selector:

```css
.card button {
  width: 100%;
}
```

How this selector is used in automation:

```java
driver.findElement(By.cssSelector(".card button"));
```

```javascript
await page.locator(".card button").click();
```

This means:
- find `button`
- only when it is inside an element with class `card`

This can help narrow the match, but very long descendant chains can become fragile.

Direct child selector:

```css
.menu > li {
  list-style: none;
}
```

This means only direct child `li` elements, not deeper nested ones.

How this selector is used in automation:

```java
driver.findElement(By.cssSelector(".menu > li"));
```

```javascript
await page.locator(".menu > li").count();
```

Use this when you want only the first level of matching children.

### Class and id in HTML

```html
<div id="profile-card" class="card highlighted"></div>
```

This element:
- has one id: `profile-card`
- has two classes: `card` and `highlighted`

Matching selectors:
- `#profile-card`
- `.card`
- `.highlighted`
- `.card.highlighted`

Automation examples:

```java
driver.findElement(By.cssSelector("#profile-card"));
driver.findElement(By.cssSelector(".card"));
driver.findElement(By.cssSelector(".card.highlighted"));
```

```javascript
await page.locator("#profile-card").click();
await page.locator(".card").count();
await page.locator(".card.highlighted").isVisible();
```

Notice `.card.highlighted` means one element that has both classes. It does not mean a `.highlighted` element inside `.card`.

### Visibility basics

A tester should know these common cases:

```css
.hidden-one {
  display: none;
}

.hidden-two {
  visibility: hidden;
}
```

Beginner difference:
- `display: none` -> element is not shown and takes no layout space
- `visibility: hidden` -> element is hidden but space is still reserved

Also common:

```css
.disabled-look {
  opacity: 0.5;
}
```

Low opacity does not mean the element is truly disabled. It may just look inactive.

## How I use it

I use CSS knowledge to:
- understand why a selector matches many elements
- understand why an element is hidden
- inspect class changes after clicks or validation
- read frontend bugs like overlap, missing spacing, or broken layout

Simple locator reminder:
- CSS selector can find elements
- CSS itself does not know business meaning
- stable attributes are usually better than fragile deep selectors
- in Selenium, CSS is usually used as `By.cssSelector("...")`
- in Playwright, CSS can be used directly in `page.locator("...")`
- even when CSS works, prefer the most stable locator, not just the shortest one

## Small examples

### Example 1: Unique id

```html
<button id="checkout-btn">Checkout</button>
```

CSS selector:

```css
#checkout-btn
```

Selenium:

```java
driver.findElement(By.cssSelector("#checkout-btn")).click();
```

Playwright:

```javascript
await page.locator("#checkout-btn").click();
```

### Example 2: Many matching elements

```html
<button class="action-btn">Save</button>
<button class="action-btn">Cancel</button>
```

Selector `.action-btn` matches both buttons.

Selenium:

```java
List<WebElement> buttons = driver.findElements(By.cssSelector(".action-btn"));
```

Playwright:

```javascript
const buttons = page.locator(".action-btn");
await buttons.nth(0).click();
```

If many elements match, you may need a better selector instead of picking by index.

### Example 3: Attribute selector

```html
<input type="password" name="password">
```

Selector:

```css
input[type="password"]
```

Selenium:

```java
driver.findElement(By.cssSelector("input[type='password']")).sendKeys("secret123");
```

Playwright:

```javascript
await page.locator("input[type='password']").fill("secret123");
```

### Example 4: Hidden message

```html
<p class="error-message hidden-one">Invalid password</p>
```

If the `hidden-one` class is removed with JavaScript, the message appears.

Automation idea:

```java
driver.findElement(By.cssSelector(".error-message"));
```

```javascript
await page.locator(".error-message").isVisible();
```

The element may exist in the DOM even when it is not visible yet. That is why "present" and "visible" are not always the same thing.

## Quick practice

1. Write one CSS selector for an element with id `search-box`.
2. Write one CSS selector for elements with class `menu-item`.
3. Write one attribute selector for an input with `type="email"`.
4. Explain the difference between `.card button` and `.card > button`.
5. Explain the difference between `display: none` and `visibility: hidden`.
6. Why can a class-based locator become unstable?
7. Write the Selenium `By.cssSelector(...)` form for `input[type="email"]`.
8. Write the Playwright `page.locator(...)` form for `.menu > li`.

## Common mistakes

- Thinking class names must be unique
- Writing very long selectors when a stable attribute exists
- Confusing `#id` with `.class`
- Treating a hidden element as missing from the DOM
- Assuming a faded element is disabled just because it looks disabled
- Learning CSS syntax but not connecting it to real locator code in Selenium or Playwright
- Using a valid CSS selector that matches the wrong element because it is too broad

## Where used in SDET/AI

- CSS locators
- UI visibility debugging
- layout defect reporting
- state change inspection after validation or user actions
- converting DevTools selector ideas into Selenium and Playwright locators
