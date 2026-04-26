# Test Case Thinking: Positive, Negative, Happy Path, and Edge Cases

## What it is

This topic is about how testers think when turning a feature into scenarios.

Important thinking patterns:
- happy path
- positive testing
- negative testing
- edge case thinking

## Why it matters

Many beginners test only the obvious successful path:
- valid login
- valid search
- valid checkout

Real bugs often appear outside that path:
- empty input
- invalid format
- too long data
- duplicate action
- unexpected timing or state

## How it works

### Happy path

This is the ideal flow where everything is valid and smooth.

Example:
- valid email
- valid password
- login succeeds

Happy path matters because the core business flow must work.

### Positive testing

Positive testing verifies that the system accepts valid input and behaves correctly.

Example:
- valid coupon code applies discount
- valid phone number is accepted

### Negative testing

Negative testing verifies that invalid input or wrong actions are handled correctly.

Example:
- wrong password shows error
- invalid email format is rejected
- empty required field blocks form submission

### Edge case thinking

Edge cases are boundary or unusual situations that are still realistic and important.

Examples:
- minimum length input
- maximum length input
- duplicate clicks
- zero quantity
- one item left in stock
- expired session during checkout

### Happy path vs positive testing

These overlap, but they are not always exactly the same.

Simple view:
- happy path = best-case main business flow
- positive testing = valid inputs and valid behavior more broadly

### Building scenarios from one requirement

Requirement:
- password must be 8 to 20 characters

Possible scenarios:
- 8 characters -> valid
- 20 characters -> valid
- 7 characters -> invalid
- 21 characters -> invalid
- empty password -> invalid

## How I use it

When I read a requirement, I ask:
- what is the normal user success path
- what invalid inputs must be rejected
- what boundary values matter
- what unusual user behavior might still happen

## Small examples

### Example 1: Login page

Happy path:
- valid email and password

Negative:
- wrong password
- empty email
- empty password

Edge:
- password at minimum allowed length
- password at maximum allowed length
- multiple failed attempts

### Example 2: Search

Positive:
- valid product name returns results

Negative:
- unsupported special input breaks nothing

Edge:
- very long search query
- no result case
- leading and trailing spaces

## Quick practice

1. Explain happy path in one line.
2. Explain negative testing in one line.
3. For a signup form, write two positive scenarios, two negative scenarios, and two edge scenarios.
4. Why is testing only the happy path dangerous?
5. For a quantity field that accepts 1 to 5, list five useful test scenarios.

## Common mistakes

- Testing only success cases
- Thinking negative testing means random invalid input only
- Ignoring minimum and maximum limits
- Missing unusual but realistic user behavior like repeat click or refresh

## Where used in SDET/AI

- manual test design
- automation coverage planning
- interview scenario questions
- validation of prompts, inputs, and outputs in AI systems
