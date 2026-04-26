# Locators and Web-First Assertions

## What it is

A locator is the way Playwright identifies an element on the page.

Playwright cannot click "the login button" unless your code tells it how to find that button.

An assertion is a verification.

Web-first assertions are Playwright assertions that wait for the expected page condition before passing or failing.

Simple beginner idea:
- locator = how to find the element
- action = what to do with the element
- assertion = what result should be true

## Why it matters

Weak locators and weak assertions are two of the biggest reasons UI tests fail.

A locator may work today and break tomorrow if it depends on:
- random generated class names
- exact page layout position
- unstable text
- long copied CSS or XPath from DevTools

An assertion may be weak if it only checks:
- element exists somewhere
- click did not throw error
- page did not crash

Good Playwright tests need both:
- stable locators
- meaningful assertions

## How it works

Playwright has several locator methods:

```ts
page.getByRole('button', { name: 'Login' });
page.getByLabel('Email');
page.getByText('Welcome');
page.getByTestId('result-message');
page.locator('#email');
```

Important:
- creating a locator does not click immediately
- the action happens when you call `.click()`, `.fill()`, `.check()`, and so on
- the verification happens when you use `expect(...)`

Example:

```ts
const loginButton = page.getByRole('button', { name: 'Login' });
await loginButton.click();
```

What this means:
- first line stores the locator instruction
- second line uses that locator and clicks the matching button

## Strong locator priority

A practical beginner order:
1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()`
5. `getByTestId()`
6. clean CSS with `locator()`
7. XPath only when truly needed

This order is different from Selenium because Playwright strongly encourages user-facing and accessibility-aware locators.

## Common locator types

### `getByRole()`

This finds elements by their accessibility role.

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

What it matches:
- an element that behaves like a button
- whose accessible name is `Login`

Important beginner point:
- `name: 'Login'` does not mean the HTML `name` attribute
- it means the accessible name of the element
- for a normal button, accessible name often comes from visible button text

Example:

```html
<button type="submit">Login</button>
```

This works:

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

Because the button role is `button` and its accessible name is `Login`.

Accessible name can also come from `aria-label`:

```html
<button aria-label="Login"></button>
```

If you want to match the HTML `name` attribute, use CSS instead:

```ts
await page.locator('button[name="loginButton"]').click();
```

Common roles:
- `button`
- `link`
- `heading`
- `textbox`
- `checkbox`
- `radio`

Examples:

```ts
await page.getByRole('button', { name: 'Save' }).click();
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
await page.getByRole('link', { name: 'Forgot Password' }).click();
```

Why it is good:
- close to how a user understands the page
- close to how accessibility tools understand the page
- often more stable than random CSS classes

Beginner warning:
- if the app has poor accessibility markup, role locators may be harder to use
- then use another stable locator

### `getByLabel()`

This finds form controls using label text.

```ts
await page.getByLabel('Email').fill('user@example.com');
```

What it usually targets:
- input connected to a label
- checkbox connected to a label
- radio button connected to a label

Example HTML idea:

```html
<label for="email">Email</label>
<input id="email" />
```

Playwright can connect the label `Email` to the input because:

```text
label for="email" matches input id="email"
```

So this:

```ts
await page.getByLabel('Email').fill('user@example.com');
```

does not type into the label.
It finds the input connected to that label and fills the input.

Another example:

```html
<label for="username">Username</label>
<input type="text" name="username" id="username">
```

This works:

```ts
await page.getByLabel('Username').fill('tomsmith');
```

Because:

```text
for="username" -> id="username"
```

If `for` and `id` do not match, `getByLabel()` may not find the input.

Broken example:

```html
<label for="user-name">Username</label>
<input id="username">
```

Here:

```text
for="user-name" does not match id="username"
```

In that case, use a direct locator:

```ts
await page.locator('#username').fill('tomsmith');
```

This is excellent for:
- email
- password
- search
- country
- checkbox labels

### `getByPlaceholder()`

This finds an input by placeholder text.

```ts
await page.getByPlaceholder('Search products').fill('laptop');
```

Use it when:
- placeholder text is stable
- no good label is available

Be careful:
- placeholder text may change for UX or language reasons
- placeholder is not always as strong as label

### `getByText()`

This finds visible text.

```ts
await expect(page.getByText('Login successful')).toBeVisible();
```

Good for:
- success messages
- error messages
- page text
- confirmation labels

Be careful:
- if same text appears multiple times, locator may be ambiguous
- if text changes often, test becomes fragile

### `getByTestId()`

This finds elements using a test-specific attribute.

```ts
await expect(page.getByTestId('result-message')).toHaveText('Login successful');
```

Common HTML:

```html
<p data-testid="result-message">Login successful</p>
```

Why it is useful:
- stable for automation
- not tied to styling
- not tied to exact page layout

Good team practice:
- ask developers to add stable `data-testid` attributes for important elements

### `locator()`

`locator()` is the general locator method.

It is commonly used with CSS:

```ts
await page.locator('#email').fill('user@example.com');
await page.locator('.login-form button').click();
await page.locator("input[name='password']").fill('secret123');
```

Use CSS when:
- role/label/text/test id is not enough
- you need a specific structural selector
- the CSS is short, clear, and stable

### XPath in Playwright

Playwright can use XPath:

```ts
await page.locator("//button[text()='Login']").click();
```

But do not jump to XPath first.

Use XPath when:
- CSS cannot express the relationship cleanly
- you need text or tree-navigation logic
- the XPath is still readable and stable

Avoid:
- long absolute XPath copied from DevTools

## Locator vs element handle

Beginners may hear "element handle" in old examples.

Simple difference:
- locator = smart reusable instruction to find an element
- element handle = reference to a specific element at one moment

Prefer locator for normal tests.

Why:
- Playwright can retry and re-check locator actions
- locators are better for dynamic pages

## One locator or many locators?

One element:

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

Many elements:

```ts
const cards = page.locator('.product-card');
await expect(cards).toHaveCount(3);
```

Access first element:

```ts
await page.locator('.product-card').first().click();
```

Access by index:

```ts
await page.locator('.product-card').nth(1).click();
```

Important:
- index starts from `0`
- index-based locators can become fragile if order changes

## Locator chaining

You can search inside a specific area.

```ts
const profileCard = page.getByTestId('profile-card');
await profileCard.getByRole('button', { name: 'Edit' }).click();
```

Meaning:
- find the profile card
- inside that card, find the Edit button

This is useful when the same button text appears in many places.

## Web-first assertions

Web-first assertions wait for expected UI state.

Examples:

```ts
await expect(page).toHaveTitle(/Dashboard/);
await expect(page).toHaveURL(/dashboard/);
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
await expect(page.getByTestId('result-message')).toHaveText('Login successful');
await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();
```

Simple meaning:
- Playwright repeatedly checks for the expected condition until timeout
- if the condition becomes true, assertion passes
- if not, assertion fails with useful details

## Common assertions and what they mean

### `toBeVisible()`

```ts
await expect(page.getByText('Welcome')).toBeVisible();
```

Means:
- element should exist
- element should be visible to the user

### `toHaveText()`

```ts
await expect(page.getByTestId('status')).toHaveText('Completed');
```

Means:
- the element text should become exactly or match the expected text

### `toContainText()`

```ts
await expect(page.getByTestId('message')).toContainText('saved');
```

Means:
- element text should contain a smaller piece of text

### `toHaveValue()`

```ts
await expect(page.getByLabel('Email')).toHaveValue('user@example.com');
```

Means:
- input value should be the expected value

### `toBeChecked()`

```ts
await expect(page.getByLabel('Remember me')).toBeChecked();
```

Means:
- checkbox or radio button should be selected

### `toBeEnabled()`

```ts
await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();
```

Means:
- button or control should be enabled and usable

## Selenium vs Playwright locator thinking

Selenium example:

```java
driver.findElement(By.id("email")).sendKeys("user@test.com");
```

Playwright example:

```ts
await page.getByLabel('Email').fill('user@test.com');
```

Selenium often asks:
- which DOM attribute should I use

Playwright often asks:
- how would the user identify this element
- is there a role, label, text, or test id

Both need stable locators.
Playwright just gives more user-facing locator options by default.

## How I use it

I choose locators in this order:
1. role for buttons, links, headings
2. label for form fields
3. test id for important automation targets
4. text for stable visible messages
5. CSS for clean structural matching
6. XPath only when necessary

For assertions, I ask:
- what should the user see after this action
- what URL or title should change
- what text, value, or state proves success

## Small examples

### Example 1: Login button

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

### Example 2: Email field

```ts
await page.getByLabel('Email').fill('user@example.com');
```

### Example 3: Success message

```ts
await expect(page.getByTestId('result-message')).toHaveText('Login successful');
```

### Example 4: Narrow search inside a card

```ts
const card = page.getByTestId('profile-card');
await card.getByRole('button', { name: 'Edit' }).click();
```

### Example 5: Count matching elements

```ts
await expect(page.locator('.product-card')).toHaveCount(3);
```

## Quick practice

1. What is a locator?
2. What is the difference between a locator and an action?
3. Why is `getByRole()` often stronger than a random CSS class?
4. What does `getByLabel('Email')` usually target?
5. When is `getByTestId()` useful?
6. Why can index-based locators be fragile?
7. What is a web-first assertion?
8. Write one assertion each for visible heading, URL, input value, and checkbox selected state.

## Common mistakes

- Choosing a locator only because it works once
- Jumping straight to copied CSS or XPath without checking role/label/test id
- Using unstable visible text as the main locator
- Thinking locator creation performs the click
- Using `.nth()` everywhere when better locators exist
- Writing action-only tests without meaningful assertions
- Checking visibility when the real success condition is text, URL, value, or state

## Where used in SDET/AI

- every Playwright UI test
- flaky test analysis
- code review of locator strategy
- accessibility-aware automation
- interview questions on Playwright stability
