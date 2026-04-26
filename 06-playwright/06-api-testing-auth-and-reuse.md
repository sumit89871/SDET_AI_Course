# API Testing, Auth, and Reuse

## What it is

Playwright is mainly known for browser automation, but it also has built-in API request support.

That means a Playwright test project can do:
- UI browser actions
- API setup calls
- API validations
- authentication state reuse
- API + UI combined flows

Simple beginner understanding:
- UI part verifies what user sees and does
- API part helps prepare data or verify backend behavior faster

## Why it matters

Real UI test suites become slow and flaky when every test does everything through the browser.

Example slow flow:
1. open browser
2. login through UI
3. create customer through UI
4. create order through UI
5. open dashboard
6. verify order appears

Better test design may be:
1. create customer through API
2. create order through API
3. open browser
4. verify order appears in UI

This is faster because the test spends browser time only where user-facing verification matters.

## How it works

Playwright gives a built-in `request` fixture.

Example:

```ts
test('api health check', async ({ request }) => {
  const response = await request.get('https://api.example.com/health');
  expect(response.status()).toBe(200);
});
```

How to read this:
- `request` is Playwright's API request object
- `request.get(...)` sends GET request
- `response.status()` reads HTTP status code
- `expect(...)` verifies result

## Important API terms

### 1. Request

A request is what your test sends to the server.

Examples:
- GET user details
- POST create user
- PUT update user
- DELETE remove user

### 2. Response

A response is what the server sends back.

Common things to verify:
- status code
- JSON body
- error message
- created ID
- response time later in API module

### 3. JSON body

Most APIs send and receive JSON.

Example:

```json
{
  "name": "Asha",
  "email": "asha@example.com"
}
```

In TypeScript, this is written as an object:

```ts
const user = {
  name: 'Asha',
  email: 'asha@example.com'
};
```

## API requests in Playwright

### GET request

```ts
const response = await request.get('https://api.example.com/users/1');
expect(response.status()).toBe(200);
```

Use GET to read data.

### POST request

```ts
const response = await request.post('https://api.example.com/users', {
  data: {
    name: 'Asha',
    email: 'asha@example.com'
  }
});

expect(response.ok()).toBeTruthy();
```

Use POST to create data.

### Reading JSON

```ts
const body = await response.json();
expect(body.email).toBe('asha@example.com');
```

Meaning:
- convert response body to JavaScript/TypeScript object
- verify a field from it

## API + UI combination

Example:

```ts
import { test, expect } from '@playwright/test';

test('create user with api and verify in ui', async ({ page, request }) => {
  const response = await request.post('https://api.example.com/users', {
    data: {
      name: 'Asha',
      email: 'asha@example.com'
    }
  });

  expect(response.ok()).toBeTruthy();

  await page.goto('https://example.com/users');
  await expect(page.getByText('asha@example.com')).toBeVisible();
});
```

Simple meaning:
- create user through API
- verify the API call succeeded
- open UI
- check that created user is visible

## When API + UI is a good idea

Use API setup when:
- UI setup is long and not the focus of this test
- data creation through UI is slow
- you need reliable test data
- you want to test a specific UI screen without repeating old flows

Example:
- if test is about dashboard display, create data through API and verify dashboard through UI

## When API + UI is not a good idea

Do not skip UI when the UI flow itself is what you are testing.

Example:
- if test is about "user can create customer from UI"
- then creating customer through API would skip the actual thing being tested

Simple rule:
- use API for setup
- use UI for the behavior under test

## Authentication reuse

Many tests need a logged-in user.

Slow beginner approach:
- every test logs in through UI

Better approach for many suites:
1. log in once
2. save browser state
3. reuse that state in later tests

This saved browser state is called `storageState`.

## What `storageState` means

`storageState` can store:
- cookies
- local storage

These are often enough to keep a browser session logged in.

Simple beginner understanding:
- browser remembers login using cookies/local storage
- Playwright can save that memory into a file
- later tests can start with that saved login memory

## Saving auth state

Example setup idea:

```ts
await page.goto('https://example.com/login');
await page.getByLabel('Email').fill('user@example.com');
await page.getByLabel('Password').fill('secret123');
await page.getByRole('button', { name: 'Login' }).click();
await expect(page).toHaveURL(/dashboard/);

await page.context().storageState({ path: 'playwright/.auth/user.json' });
```

How to read it:
- login through UI once
- verify login worked
- save current browser context storage into a JSON file

## Reusing auth state

In config, a project can reuse storage state.

Example idea:

```ts
use: {
  storageState: 'playwright/.auth/user.json'
}
```

Meaning:
- tests start with saved cookies/local storage
- user may already be logged in

## When not to reuse login state

Do not reuse saved auth when testing:
- login page itself
- logout behavior
- session expiry
- permission changes
- role switching
- first-time login behavior

Why:
- saved state can hide bugs in the actual login/session flow

## Setup projects

In larger Playwright frameworks, teams may create a setup test that logs in and saves auth state.

Example idea:

```text
tests/
  auth.setup.ts
  dashboard.spec.ts
playwright/.auth/
  user.json
```

Simple meaning:
- `auth.setup.ts` prepares logged-in state
- later tests reuse that state

You do not need to master setup projects on day one, but you should understand the purpose.

## Reuse through helper functions

Repeated API setup should move into helper functions.

```ts
import { expect, type APIRequestContext } from '@playwright/test';

export async function createUser(
  request: APIRequestContext,
  name: string,
  email: string
): Promise<void> {
  const response = await request.post('https://api.example.com/users', {
    data: { name, email }
  });

  expect(response.ok()).toBeTruthy();
}
```

What each part means:
- `APIRequestContext` is the Playwright type for API request object
- `name` and `email` are typed inputs
- `Promise<void>` means async function returns no useful value
- function verifies API success before continuing

## API data cleanup

Good automation also thinks about cleanup.

If your test creates data, ask:
- should it delete the data after test?
- should it use unique test data?
- should the environment reset automatically?

Example unique email:

```ts
const email = `user-${Date.now()}@example.com`;
```

Why:
- avoids conflict with existing users
- makes repeated test runs safer

## How I use it

My practical rule:
- use API to prepare test data when the setup is not the feature under test
- use UI to verify the user-facing behavior
- always verify API setup succeeded before continuing
- use storage state for normal logged-in tests
- avoid storage state for login/session-specific tests

## Small examples

### Example 1: Check API status

```ts
const response = await request.get('https://api.example.com/health');
expect(response.status()).toBe(200);
```

### Example 2: Read JSON response

```ts
const response = await request.get('https://api.example.com/profile');
const body = await response.json();

expect(body.role).toBe('admin');
```

### Example 3: Create data and verify UI

```ts
const email = `user-${Date.now()}@example.com`;

const response = await request.post('https://api.example.com/users', {
  data: { name: 'Test User', email }
});

expect(response.ok()).toBeTruthy();

await page.goto('https://example.com/users');
await expect(page.getByText(email)).toBeVisible();
```

### Example 4: Save storage state

```ts
await page.context().storageState({ path: 'playwright/.auth/user.json' });
```

## Quick practice

1. What is the purpose of the `request` fixture?
2. What is the difference between API setup and UI verification?
3. Why is API setup often faster than UI setup?
4. What does `response.status()` return?
5. What does `response.json()` do?
6. What does `storageState` usually save?
7. Name two cases where you should not reuse saved auth state.
8. Why should test data often be unique?
9. Why should API setup be verified before UI steps continue?

## Common mistakes

- Using UI for every setup step even when API setup is cleaner
- Skipping API response verification before opening UI
- Reusing storage state in login tests
- Forgetting that saved auth can become stale
- Creating duplicate test data and causing conflicts
- Mixing setup, action, and assertion so the test purpose becomes unclear
- Thinking API + UI means you no longer need a separate API testing module

## Where used in SDET/AI

- test data setup
- login state reuse
- faster regression suites
- API + UI end-to-end flows
- framework design interviews
