# TypeScript for Playwright

## What it is

TypeScript is JavaScript with types.

Simple meaning:
- JavaScript tells the program what to do
- TypeScript adds extra information about what kind of values are expected

For Playwright, TypeScript helps you write safer tests and understand code faster.

Important point:
- you do not need to become a full TypeScript expert before starting Playwright
- you only need the TypeScript that shows up often in Playwright tests, helper files, fixtures, and page objects

## Why it matters

If you skip TypeScript completely, these things feel harder:
- understanding function inputs and return values
- reading framework code
- writing reusable helpers
- using page objects cleanly
- catching wrong value types early

For interview preparation, TypeScript is a strong choice because many Playwright teams use:
- `.spec.ts` test files
- `playwright.config.ts`
- typed helper functions
- typed page object classes

## How it works

### 1. Variables with types

In JavaScript, you can write:

```js
let username = 'sumit';
```

In TypeScript, you can write:

```ts
let username: string = 'sumit';
let retryCount: number = 2;
let isLoggedIn: boolean = false;
```

Meaning:
- `string` -> text
- `number` -> numeric value
- `boolean` -> `true` or `false`

These are not the only TypeScript types.
They are just the first three types you should learn because they appear everywhere.

### Are there more data types?

Yes. TypeScript has more types.

For Playwright learning, you do not need all of them on day one.
But you should recognize the common ones.

Common practical types:

| Type | Simple meaning | Playwright example |
| --- | --- | --- |
| `string` | text | username, URL, button name |
| `number` | numeric value | timeout, retry count, status code |
| `boolean` | true/false | is logged in, is enabled |
| `string[]` | list of strings | user roles, menu names |
| `object` | grouped data | login data, API payload |
| `null` | intentionally no value | error message not available yet |
| `undefined` | value not provided | optional config value missing |
| `any` | anything allowed | avoid unless temporary |
| `unknown` | unknown value, safer than `any` | API or external data before checking |
| `void` | returns nothing useful | helper function that only performs actions |
| `Promise<void>` | async function returns nothing useful | Playwright action helper |

Simple beginner rule:
- learn `string`, `number`, and `boolean` first
- then learn arrays, objects, `null`, `undefined`, and function return types
- avoid advanced types until normal Playwright tests feel comfortable

### `null` vs `undefined`

Both mean "no usable value", but they are slightly different.

`null` means:
- we intentionally set no value

```ts
let errorMessage: string | null = null;
```

`undefined` means:
- value was not provided or not assigned

```ts
let token: string | undefined;
```

In beginner Playwright code, you will most often see these when:
- an optional value may not exist
- config value may be missing
- API field may not come in response

### `any`

`any` means TypeScript will allow anything.

```ts
let responseBody: any = {};
```

This is easy but risky.

Why risky:
- TypeScript stops protecting you
- wrong property names may not be caught early

Beginner rule:
- avoid `any` unless you are temporarily stuck

### `unknown`

`unknown` means the value can be anything, but you must check it before using it deeply.

```ts
let apiData: unknown;
```

This is safer than `any`, but beginners do not need to use it heavily at first.

### `void` and `Promise<void>`

`void` means a function does not return a useful value.

```ts
function printMessage(): void {
  console.log('Hello');
}
```

`Promise<void>` is common in Playwright helper methods because Playwright actions are async.

```ts
async function openLoginPage(page: Page): Promise<void> {
  await page.goto('/login');
}
```

Meaning:
- function does async work
- caller should `await` it
- it does not return useful data

### 2. Type inference

TypeScript can often guess the type from the value.

```ts
let baseUrl = 'https://example.com';
let timeout = 3000;
```

Here TypeScript already understands:
- `baseUrl` is a `string`
- `timeout` is a `number`

So you do not need to manually type every variable.

### 3. Arrays

```ts
const users: string[] = ['Asha', 'Rahul', 'Neha'];
const statusCodes: number[] = [200, 201, 404];
```

Meaning:
- `string[]` -> array of strings
- `number[]` -> array of numbers

### 4. Objects

An object stores related values together.

Simple beginner meaning:
- object = grouped data
- key = the field name
- value = the actual data stored in that field

Example:

```ts
const loginData = {
  email: 'user@example.com',
  password: 'secret123'
};
```

This creates one object named `loginData`.

It stores two key-value pairs:
- `email` -> `'user@example.com'`
- `password` -> `'secret123'`

So the object means:

```text
loginData has an email value and a password value.
```

This is similar to:
- Python dictionary
- Java `Map` / `HashMap`

Beginner comparison:

```text
TypeScript object ~= Python dictionary ~= Java HashMap
```

But TypeScript objects are often used with a fixed shape.

#### Object with TypeScript type shape

Now look at this fuller example:

```ts
const loginData: { email: string; password: string } = {
  email: 'user@example.com',
  password: 'secret123'
};
```

This has two parts:

```ts
{ email: string; password: string }
```

This is the type shape.

It tells TypeScript:
- this object must have `email`
- `email` must be a string
- this object must have `password`
- `password` must be a string

This part:

```ts
{
  email: 'user@example.com',
  password: 'secret123'
}
```

is the actual object value.

It stores the real data.

Read the full line like this:

```text
Create a constant named loginData.
Its type must be an object with email and password as strings.
Store actual email and password values inside it.
```

#### Why this is not a function

This is an object:

```ts
const loginData = {
  email: 'user@example.com',
  password: 'secret123'
};
```

It stores data.

This is a function:

```ts
function login() {
  console.log('logging in');
}
```

It performs an action when called.

Simple difference:
- object -> stores data
- function -> does work

#### How to access object values

Use dot syntax:

```ts
console.log(loginData.email);
console.log(loginData.password);
```

Meaning:
- `loginData.email` gives `'user@example.com'`
- `loginData.password` gives `'secret123'`

Playwright example:

```ts
await page.getByLabel('Email').fill(loginData.email);
await page.getByLabel('Password').fill(loginData.password);
```

This means:
- fill email field using stored email
- fill password field using stored password

#### How to update object values

If the object is stored in `let`, you can update its fields:

```ts
let loginData = {
  email: 'user@example.com',
  password: 'secret123'
};

loginData.password = 'newSecret456';
```

If the object is stored in `const`, you cannot replace the whole object variable, but object fields can still be changed unless you make it readonly.

```ts
const loginData = {
  email: 'user@example.com',
  password: 'secret123'
};

loginData.password = 'newSecret456';
```

This is allowed because the variable still points to the same object.

But this is not allowed:

```ts
// loginData = { email: 'new@example.com', password: 'abc' };
```

Why:
- `const` prevents assigning a new object to `loginData`
- it does not automatically freeze the inside fields

#### Fixed shape meaning

Fixed shape means TypeScript expects specific fields with specific types.

Example:

```ts
const loginData: { email: string; password: string } = {
  email: 'user@example.com',
  password: 'secret123'
};
```

This shape says:

```text
loginData must have:
- email as string
- password as string
```

This is invalid because `password` is missing:

```ts
const loginData: { email: string; password: string } = {
  email: 'user@example.com'
};
```

This is invalid because `password` should be a string, not a number:

```ts
const loginData: { email: string; password: string } = {
  email: 'user@example.com',
  password: 12345
};
```

Why fixed shape helps:
- catches spelling mistakes
- catches missing fields
- catches wrong value types
- makes test data easier to understand

#### Plain object vs class instance object

A plain object is created directly:

```ts
const loginData = {
  email: 'user@example.com',
  password: 'secret123'
};
```

Use plain objects mostly for:
- test data
- API payloads
- config-like grouped values

A class instance object is created from a class:

```ts
const loginPage = new LoginPage(page);
```

Use class instance objects mostly for:
- page objects
- reusable actions
- methods that interact with the browser

Simple memory:

```text
loginData = data holder
loginPage = action holder
```

Example:

```ts
await page.getByLabel('Email').fill(loginData.email);
await loginPage.login(loginData.email, loginData.password);
```

Here:
- `loginData.email` gives stored data
- `loginPage.login(...)` runs an action method

#### Object vs interface

An object stores actual data.

```ts
const loginData = {
  email: 'user@example.com',
  password: 'secret123'
};
```

An interface describes the shape of data.

```ts
interface LoginData {
  email: string;
  password: string;
}
```

Then use it like this:

```ts
const loginData: LoginData = {
  email: 'user@example.com',
  password: 'secret123'
};
```

Why this is cleaner:
- reusable shape
- easier to read
- avoids repeating `{ email: string; password: string }` everywhere

### 5. Functions

Function parameters and return types are very common in Playwright helpers.

Simple beginner meaning:
- function = reusable block of code
- parameter = input to the function
- return value = output from the function
- function call = actually running the function

Defining a function does not run it.
You must call it.

### Define and call a simple function

```ts
function buildUserMessage(name: string): string {
  return `Hello, ${name}`;
}
```

Read it like this:
- `name: string` -> function expects a string input
- `: string` after the bracket -> function returns a string

Call the function:

```ts
const message = buildUserMessage('Sumit');
console.log(message);
```

Output:

```text
Hello, Sumit
```

What happened:
1. `buildUserMessage('Sumit')` calls the function
2. `'Sumit'` goes into the `name` parameter
3. function returns `'Hello, Sumit'`
4. returned value is stored in `message`

Another example:

```ts
function isSuccessStatus(code: number): boolean {
  return code >= 200 && code < 300;
}
```

Call it:

```ts
const result = isSuccessStatus(201);
console.log(result);
```

Output:

```text
true
```

### Function with no return value

Some functions do work but do not return useful data.

```ts
function printStatus(status: string): void {
  console.log(`Status is ${status}`);
}
```

Call it:

```ts
printStatus('Passed');
```

Meaning:
- function prints something
- it does not return a value to store
- `void` means no useful return value

### One function calling another

Real automation code often has helper functions calling other helper functions.

```ts
function buildLoginMessage(email: string): string {
  return `Logging in as ${email}`;
}

function printLoginMessage(email: string): void {
  const message = buildLoginMessage(email);
  console.log(message);
}

printLoginMessage('user@example.com');
```

Output:

```text
Logging in as user@example.com
```

What happens:
1. `printLoginMessage(...)` is called
2. inside it, `buildLoginMessage(...)` is called
3. returned message is stored
4. message is printed

### Async function call in Playwright

Playwright helper functions are often async, meaning they can wait for browser work like opening a page, clicking, or typing.

```ts
async function openLoginPage(page: Page): Promise<void> {
  await page.goto('/login');
}
```

Call it inside a test:

```ts
test('user can open login page', async ({ page }) => {
  await openLoginPage(page);
});
```

In `async ({ page })`:
- `async` means this test function can wait for browser actions
- `{ page }` means Playwright gives this test a ready browser page
- `page` is then passed into `openLoginPage(page)`

Easier way to understand the syntax:

```ts
test(testName, functionToRun);
```

Split version:

```ts
const testName = 'user can open login page';

const functionToRun = async ({ page }) => {
  await openLoginPage(page);
};

test(testName, functionToRun);
```

Common Playwright version:

```ts
test('user can open login page', async ({ page }) => {
  await openLoginPage(page);
});
```

Meaning:
- first value = test name
- second value = async function Playwright should run
- `{ page }` = take the ready browser page from Playwright

Why `await` is used when calling:
- `openLoginPage(page)` does browser work
- browser work takes time
- `await` waits until that helper finishes

### Function call memory rule

```text
Function definition = create the reusable code
Function call = run the reusable code
```

Example:

```ts
function greet(name: string): string {
  return `Hello, ${name}`;
}

const text = greet('Asha');
```

Here:
- `function greet(...) { ... }` defines the function
- `greet('Asha')` calls the function

### 6. Optional values

Sometimes a value may be missing.

```ts
let errorMessage: string | null = null;
```

Meaning:
- this variable can hold a string
- or it can hold `null`
- `|` means OR, so `string | null` means `string` OR `null`

This is useful when a field or response value may not exist yet.

### 7. Interfaces

An interface is a reusable shape for an object.

```ts
interface LoginUser {
  email: string;
  password: string;
}

const user: LoginUser = {
  email: 'user@example.com',
  password: 'secret123'
};
```

Why this matters:
- Playwright projects often pass test data around
- interfaces keep that data shape clear

### 8. `async` and `await`

This is one of the most important parts for Playwright.

`async` means:
- this function can do work that takes time
- this function can use `await` inside it

Simple memory:

```text
async function = a function that can wait
await line = the line it waits for
```

Playwright actions are asynchronous, so you usually write:

```ts
await page.goto('https://example.com');
await page.getByLabel('Email').fill('user@example.com');
await page.getByRole('button', { name: 'Login' }).click();
```

Simple meaning:
- the action takes time
- `await` tells the test to wait for that async operation to finish

Without `await`, the next line may run too early.

Example:

```ts
async function openLoginPage(page: Page): Promise<void> {
  await page.goto('/login');
}
```

Meaning:
- `async` -> this function has async browser work
- `await` -> wait until page opens
- `Promise<void>` -> function finishes later and returns nothing useful

### How to read chained Playwright syntax

Playwright code often joins multiple small pieces using dots.

Example:

```ts
await page.getByRole('button', { name: 'Login' }).click();
```

Read it left to right:
- `await` -> wait for the action to finish
- `page` -> current browser tab/page
- `.getByRole('button', { name: 'Login' })` -> find the button named `Login`
- `.click()` -> click that found button

Plain English:

```text
Wait, then on the current page find the Login button and click it.
```

The object part:

```ts
{ name: 'Login' }
```

means:
- pass an option called `name`
- with value `Login`

This object helps Playwright choose the correct button when there may be many buttons on the page.

### 9. Imports and exports

One file can share code with another file.

Example helper:

```ts
export function buildUrl(path: string): string {
  return `https://example.com${path}`;
}
```

Use it in another file:

```ts
import { buildUrl } from './utils/urlHelper';
```

This matters because Playwright frameworks often split code into:
- tests
- pages
- utils
- fixtures

Short Java comparison:
- Java uses `public class` so a class can be accessed from another package/file
- TypeScript uses `export` so a function, class, or value can be imported from another file
- TypeScript also has `public`, `private`, and `protected`, but those are mainly for class members

Simple memory:

```text
export from the file that owns the code
import in the file that wants to use the code
```

Example:

```ts
// pages/LoginPage.ts
export class LoginPage {
}
```

```ts
// tests/login.spec.ts
import { LoginPage } from '../pages/LoginPage';
```

### 10. Classes

Classes are commonly used in page object models.

A class is a blueprint.

Simple meaning:
- class = blueprint
- object = real thing created from the blueprint
- constructor = special method that runs when object is created
- `new` = keyword used to create an object from a class

```ts
class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string): Promise<void> {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}
```

You do not need advanced OOP for Playwright, but you should understand:
- constructor
- class property
- method
- object creation

### Basic class without Playwright

```ts
class User {
  email: string;
  password: string;

  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }

  printEmail(): void {
    console.log(this.email);
  }
}
```

What this means:
- `class User` creates a blueprint named `User`
- `email` and `password` are class properties
- `constructor(...)` runs when you create a new `User`
- `this.email` means this object's `email` property
- `printEmail()` is a method, which means a function inside a class

Create an object:

```ts
const user = new User('user@example.com', 'secret123');
```

Meaning:
- `new User(...)` creates an object from the `User` class
- `'user@example.com'` goes into the constructor's `email` parameter
- `'secret123'` goes into the constructor's `password` parameter
- `user` stores the created object

Use the object:

```ts
console.log(user.email);
user.printEmail();
```

Output:

```text
user@example.com
user@example.com
```

### Constructor shortcut in TypeScript

This longer version:

```ts
class LoginPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }
}
```

Can be written shorter in TypeScript:

```ts
class LoginPage {
  constructor(private page: Page) {}
}
```

Meaning:
- receive `page` in the constructor
- create a private class property named `page`
- store the received value in that property

This shortcut is common in Playwright page objects.

### Creating a Playwright page object

Class:

```ts
class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string): Promise<void> {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}
```

Create object inside test:

```ts
test('user can login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('user@example.com', 'secret123');
});
```

How to read this:
- Playwright gives `page`
- `new LoginPage(page)` creates a `LoginPage` object
- constructor stores that `page`
- `loginPage.login(...)` calls the login method
- inside the method, `this.page` uses the stored Playwright page

Simple memory:

```text
class LoginPage = blueprint
new LoginPage(page) = create object
loginPage.login(...) = call method on that object
```

### 11. Common Playwright types you will keep seeing

Very common types:
- `Page` -> browser page/tab
- `Locator` -> Playwright element locator
- `BrowserContext` -> isolated browser session
- `APIRequestContext` -> API request helper context

Example:

```ts
import { type Locator, type Page } from '@playwright/test';
```

### 12. The minimum TypeScript mindset for you

For this course, the goal is not:
- advanced generics
- complex type programming
- TypeScript tricks

The real goal is:
- read the code
- know what input a function expects
- know what output it returns
- avoid silly mistakes
- write clean Playwright tests and helpers

## How I use it

I use TypeScript in Playwright for:
- test files
- helper methods
- test data objects
- page object classes
- fixture extension
- config files

Most common beginner usage:
- typed parameters
- typed return values
- interfaces for data
- `async` and `await`

## Small examples

Typed function:

```ts
function addTimeout(base: number, extra: number): number {
  return base + extra;
}
```

Typed object:

```ts
interface Product {
  name: string;
  price: number;
}

const product: Product = {
  name: 'Keyboard',
  price: 1200
};
```

Playwright helper:

```ts
async function login(page: Page, email: string, password: string): Promise<void> {
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}
```

Array of objects:

```ts
interface TestUser {
  email: string;
  role: string;
}

const users: TestUser[] = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'viewer@example.com', role: 'viewer' }
];
```

## Quick practice

1. Create a variable `baseUrl` of type `string`.
2. Create a function `isValidStatus(code)` that accepts a number and returns a boolean.
3. Create an interface `LoginData` with `email` and `password`.
4. Write one async function that accepts `page` and opens a URL.
5. Explain in simple words why `await` is needed before `page.goto(...)`.

## Common mistakes

- Trying to learn all of TypeScript before writing one Playwright test
- Forgetting `await` before Playwright actions
- Writing types so much that the code becomes noisy
- Not understanding `string | null`
- Treating interfaces like runtime objects instead of shape definitions
- Getting scared by `Page` and `Locator` types even though they are just named Playwright objects

## Where used in SDET/AI

- Playwright test files
- page objects and helpers
- typed test data
- fixture design
- framework readability
