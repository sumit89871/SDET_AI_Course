# Handling UI Elements and Waits

## What it is

Playwright does more than click one button. Real web apps contain many UI pieces such as:
- text inputs
- buttons
- checkboxes
- radio buttons
- dropdowns
- dialogs
- file uploads
- multiple tabs or popups
- frames or iframes

This note also explains waits and synchronization in Playwright.

Synchronization means:
- making sure your test acts when the page is ready
- making sure your assertion checks the right state at the right time

## Why it matters

A beginner often understands simple typing but gets confused when:
- a dropdown does not behave like a text box
- a dialog blocks the page
- an element is inside an iframe
- a button opens a new tab
- a test passes locally but fails in CI
- Playwright auto-waits but the test still fails

Playwright reduces many timing problems, but it does not remove the need to understand page behavior.

## How it works

## 1. Text boxes

Text boxes are used to enter or update text such as email, password, search, city, or name.

```ts
await page.getByLabel('Email').fill('user@test.com');
```

Use `fill()` when you want to replace the current value.

Meaning:
- find the input connected to label `Email`
- clear existing value if needed
- type the new value

If you want to simulate keyboard typing more closely:

```ts
await page.getByLabel('Search').pressSequentially('laptop');
```

Most beginner automation can start with `fill()`.

Common use:
- login forms
- search boxes
- profile forms
- checkout forms

## 2. Buttons

A button is a clickable UI element that usually triggers an action.

Common button actions:
- submit a form
- open a popup
- save data
- delete data
- move to next page

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

After clicking, verify the result.

Examples:
- success message
- error message
- URL change
- heading change
- table row added
- popup opened

Better button flow:

```ts
await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByTestId('result-message')).toHaveText('Login successful');
```

Important:
- click only proves Playwright clicked
- assertion proves the application behaved correctly

## 3. Checkboxes

Checkboxes are used when an option can be selected or unselected.

```ts
await page.getByLabel('Remember me').check();
await expect(page.getByLabel('Remember me')).toBeChecked();
```

Why `check()` is useful:
- it makes sure checkbox becomes checked
- it avoids blindly toggling the current state

If you use `click()` blindly:
- checked can become unchecked
- unchecked can become checked

So for checkboxes:
- use `check()` when you want checked
- use `uncheck()` when you want unchecked
- use `toBeChecked()` to verify

## 4. Radio buttons

Radio buttons usually allow only one option in a group.

```ts
await page.getByLabel('Admin').check();
await expect(page.getByLabel('Admin')).toBeChecked();
```

Important difference:
- checkbox = many options can be selected
- radio button = usually one option in a group can be selected

Common use:
- role
- payment type
- shipping method
- yes/no choice

## 5. Dropdowns

For normal HTML `select` dropdowns, use `selectOption()`.

```ts
await page.getByLabel('Country').selectOption('india');
```

This selects by option value.

Select by label:

```ts
await page.getByLabel('Country').selectOption({ label: 'India' });
```

Select by value:

```ts
await page.getByLabel('Country').selectOption({ value: 'india' });
```

Select by index:

```ts
await page.getByLabel('Country').selectOption({ index: 1 });
```

Use index carefully because dropdown order can change.

Important:
- `selectOption()` works for normal HTML `select`
- custom dropdowns made with `div`, `button`, and `li` need click-based handling

Custom dropdown idea:

```ts
await page.getByRole('button', { name: 'Country' }).click();
await page.getByRole('option', { name: 'India' }).click();
```

## 6. Dialogs

Browser dialogs include:
- alert
- confirm
- prompt

Dialogs block normal page interaction until handled.

In Playwright, handle dialogs using an event listener.

```ts
page.on('dialog', async dialog => {
  console.log(dialog.message());
  await dialog.accept();
});

await page.getByRole('button', { name: 'Open Alert' }).click();
```

How to read this:
- `page.on('dialog', ...)` prepares Playwright to handle a browser dialog
- `dialog.message()` reads the dialog text
- `dialog.accept()` clicks OK
- button click triggers the dialog

Important:
- register the dialog handler before the action that opens the dialog

## 7. File upload

File upload means sending a local file to the web application.

Best beginner approach:
- locate the HTML file input
- use `setInputFiles()`

```ts
await page.getByLabel('Upload file').setInputFiles('sample-upload.txt');
```

Meaning:
- find the file input
- attach the local file path
- browser treats it like user selected the file

Why this is preferred:
- simple
- stable
- no OS popup handling needed

If the input is hidden, Playwright can often still set files on the input if you can locate it.

Common use:
- resume upload
- profile picture upload
- invoice upload
- CSV import

## 8. New tabs and popups

Sometimes clicking a button or link opens a new tab or popup.

Why this matters:
- your original `page` still points to the old page
- the new tab is a different page object
- you must capture and use the new page

```ts
const popupPromise = page.waitForEvent('popup');
await page.getByRole('button', { name: 'Open Help Window' }).click();
const popup = await popupPromise;

await expect(popup).toHaveTitle(/Help/);
```

How to read this:
- prepare to wait for popup before clicking
- click the button that opens popup
- store popup as a new page
- verify inside the popup

Beginner memory rule:
- old tab = `page`
- new tab = new `Page` object from event

## 9. Frames and iframes

An iframe is another page loaded inside the main page.

Simple beginner understanding:
- main page is one page
- iframe is another page inside that page

If an element is inside an iframe, normal `page.getBy...` may not find it.

Use `frameLocator()`.

```ts
const frame = page.frameLocator('#help-frame');
await expect(frame.getByText('Frame content loaded')).toBeVisible();
```

Meaning:
- locate the iframe
- search inside that iframe
- verify frame content

Selenium comparison:
- Selenium uses `driver.switchTo().frame(...)`
- Playwright commonly uses `frameLocator(...)`

Playwright does not require the same manual switch-back pattern for this common style.

## 10. What auto-waiting means

Playwright auto-waits before many actions.

Before clicking, Playwright checks actionability conditions such as:
- element exists
- element is visible
- element is stable
- element can receive events
- element is enabled

Simple meaning:
- Playwright does not immediately click the moment your line runs
- it waits until the element looks ready for that action
- if it does not become ready within timeout, the step fails

This is why Playwright often needs fewer explicit waits than Selenium.

## 11. Auto-waiting vs web-first assertions

Auto-waiting is mainly about actions.

Example:

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

Playwright waits until the button is actionable.

Web-first assertions are about expected results.

Example:

```ts
await expect(page.getByText('Login successful')).toBeVisible();
```

Playwright waits until the success text is visible.

Simple difference:
- auto-waiting = wait before action can happen
- web-first assertion = wait for expected result after action

## 12. What auto-waiting does not solve

Auto-waiting does not fully solve:
- wrong locator
- wrong expected result
- wrong test data
- backend delay where UI still does not show final result
- custom loading spinner that hides real readiness
- polling job that finishes later
- verifying business logic

Example:
- button is clickable
- click succeeds
- but backend returns error

Auto-waiting cannot make the business flow pass.
You still need a meaningful assertion.

## 13. Hard wait vs real waits

Bad beginner habit:

```ts
await page.waitForTimeout(5000);
```

This means:
- pause for exactly 5 seconds
- do not check whether the page became ready earlier
- still fail if page needs more than 5 seconds

Prefer web-first assertions:

```ts
await expect(page.getByTestId('status')).toHaveText('Completed');
```

Or wait for a specific event/response when needed.

## 14. Useful explicit waiting methods

Most beginner work should use assertions, but you should know these methods exist.

Wait for URL:

```ts
await page.waitForURL(/dashboard/);
```

Wait for response:

```ts
const responsePromise = page.waitForResponse(response =>
  response.url().includes('/api/login') && response.status() === 200
);

await page.getByRole('button', { name: 'Login' }).click();
await responsePromise;
```

Wait for popup:

```ts
const popupPromise = page.waitForEvent('popup');
await page.getByRole('link', { name: 'Open report' }).click();
const reportPage = await popupPromise;
```

## Quick comparison table

| Situation | Better Playwright approach | Avoid as default |
| --- | --- | --- |
| wait for text | `expect(locator).toHaveText(...)` | `waitForTimeout()` |
| wait for element visible | `expect(locator).toBeVisible()` | random sleep |
| wait for URL | `expect(page).toHaveURL(...)` or `waitForURL()` | checking too early |
| wait for popup | `waitForEvent('popup')` before click | clicking first and guessing |
| wait for API response | `waitForResponse(...)` | fixed pause |

## How I use it

My practical rule:
- identify the element type
- use the correct method
- verify the result after action
- use context-specific handling for dialog, popup, iframe, or upload

Before adding a wait, I ask:
- what exactly am I waiting for?
- visible element?
- text update?
- URL change?
- API response?
- popup event?

## Small examples

### Example 1: Login form

```ts
await page.getByLabel('Email').fill('user@test.com');
await page.getByLabel('Password').fill('secret123');
await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByText('Welcome')).toBeVisible();
```

### Example 2: Checkbox

```ts
await page.getByLabel('Terms and Conditions').check();
await expect(page.getByLabel('Terms and Conditions')).toBeChecked();
```

### Example 3: Dropdown

```ts
await page.getByLabel('Country').selectOption({ label: 'India' });
```

### Example 4: File upload

```ts
await page.getByTestId('upload-input').setInputFiles('sample-upload.txt');
await expect(page.getByTestId('upload-result')).toHaveText('sample-upload.txt');
```

### Example 5: Iframe

```ts
const frame = page.frameLocator('#payment-frame');
await frame.getByLabel('Card number').fill('4111111111111111');
```

## Quick practice

1. Why is `fill()` usually better than keyboard typing for normal text inputs?
2. Why should you verify after clicking a button?
3. What is the difference between checkbox and radio button?
4. What is `selectOption()` used for?
5. Why should dialog handling be registered before the click?
6. What is the Playwright method for file upload?
7. Why do you need a new page object for a popup?
8. How do you work with content inside an iframe?
9. What is the difference between auto-waiting and web-first assertions?
10. Why is `waitForTimeout()` usually weaker than waiting for a real condition?

## Common mistakes

- Treating every UI element like a text box
- Clicking a checkbox blindly instead of using `check()` or `uncheck()`
- Using `selectOption()` on a custom dropdown that is not a real `select`
- Registering dialog or popup wait after the action has already happened
- Forgetting that iframe content needs `frameLocator()`
- Using hard waits instead of state-based assertions
- Thinking auto-waiting means assertions are optional
- Waiting for visibility when the real success condition is text, URL, response, or data state

## Where used in SDET/AI

- end-to-end UI automation
- form and dashboard validation
- upload workflows
- popup and iframe handling
- flaky test reduction
- interview questions on practical Playwright usage
