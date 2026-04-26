# Cheatsheet

## Core ideas

- `page` -> current browser page/tab
- `context` -> isolated browser session/profile
- `locator` -> smart element-finding instruction
- `expect` -> assertion helper
- auto-waiting -> Playwright waits for many action-ready states automatically
- web-first assertion -> assertion that waits for the expected UI state
- Playwright Test -> built-in runner that runs `test(...)` files

## Common TypeScript bits

- `string` -> text
- `number` -> numeric value
- `boolean` -> true/false
- `string[]` -> list of strings
- object -> grouped data like login payload
- `string | null` -> text or no value
- `undefined` -> value not provided
- `any` -> anything allowed, avoid unless temporary
- `unknown` -> unknown value, check before using deeply
- `void` -> function returns nothing useful
- `Promise<void>` -> async function returns nothing useful
- `async` -> function contains async work
- `await` -> wait for async work to finish
- `interface` -> reusable object shape

## Common imports

```ts
import { test, expect } from '@playwright/test';
import { type Page, type Locator } from '@playwright/test';
```

## Common actions

```ts
await page.goto('https://example.com');
await page.getByLabel('Email').fill('user@example.com');
await page.getByRole('button', { name: 'Login' }).click();
await page.getByLabel('Remember me').check();
await page.getByLabel('Remember me').uncheck();
await page.getByLabel('Country').selectOption({ label: 'India' });
await page.getByTestId('upload-input').setInputFiles('sample-upload.txt');
```

## Common assertions

```ts
await expect(page).toHaveTitle(/Dashboard/);
await expect(page).toHaveURL(/dashboard/);
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
await expect(page.getByTestId('result-message')).toHaveText('Login successful');
await expect(page.getByLabel('Remember me')).toBeChecked();
await expect(page.getByRole('button', { name: 'Submit' })).toBeEnabled();
```

## Common locator choices

- `getByRole()` -> buttons, links, headings
- `getByLabel()` -> form fields
- `getByText()` -> visible text
- `getByTestId()` -> stable testing hook
- `locator()` -> CSS or custom locator when needed

## Context handling

Popup:

```ts
const popupPromise = page.waitForEvent('popup');
await page.getByRole('button', { name: 'Open Help Window' }).click();
const popup = await popupPromise;
```

Iframe:

```ts
const frame = page.frameLocator('#help-frame');
await expect(frame.getByText('Frame content loaded')).toBeVisible();
```

Dialog:

```ts
page.on('dialog', async dialog => {
  await dialog.accept();
});
```

## Useful debug lines

```ts
console.log(await page.title());
console.log(page.url());
await page.screenshot({ path: 'test-results/debug.png' });
```

## Avoid

- `waitForTimeout()` as a normal waiting strategy
- weak random CSS when better locators exist
- action-only tests without meaningful assertions
- giant framework complexity too early
- continuing with old `page` after a popup opens
- treating custom dropdowns like normal HTML `select` elements
