# Test Artifacts, Bug Lifecycle, and Reporting

## What it is

Test artifacts are the useful outputs of testing work.

Common beginner artifacts:
- test scenarios
- test cases
- test data
- bug reports
- test summary or status notes

## Why it matters

Good testing is not only finding issues. It is also communicating clearly so others can reproduce, fix, retest, and understand release risk.

## How it works

### Test scenario vs test case

Test scenario:
- high-level thing to verify

Example:
- verify user can log in

Test case:
- detailed steps, data, and expected result

Example:
- enter valid email
- enter valid password
- click login
- verify dashboard appears

### Good basic test case structure

- test case ID
- title
- preconditions
- steps
- test data
- expected result
- priority if useful

### Bug report basics

A useful bug report usually includes:
- title
- environment
- steps to reproduce
- actual result
- expected result
- severity
- priority
- evidence like screenshot, logs, video, or network detail

### Severity vs priority

Severity:
- how bad the issue impact is technically or functionally

Priority:
- how urgently the business wants it fixed

Example:
- typo on home page -> low severity, maybe low or medium priority
- login broken for all users -> high severity, high priority

### Simple bug lifecycle

A common bug flow:
1. new
2. assigned
3. in progress
4. fixed
5. retest
6. closed

Possible alternate states:
- reopened
- rejected
- deferred
- duplicate

### Retesting vs regression

Retesting:
- verify the specific bug fix

Regression:
- verify nearby or related areas still work after the fix

### Good bug wording

Weak:
- login not working

Better:
- `[Login][Chrome] Valid user cannot log in after entering correct password on staging`

## How I use it

I try to make my artifacts useful for another person who was not present when I found the issue. If another developer or tester can reproduce the problem quickly from my report, the artifact is doing its job.

## Small examples

### Example 1: Test case

- ID: TC_LOGIN_01
- Title: Valid user login
- Preconditions: user account exists and is active
- Steps:
  1. open login page
  2. enter valid email
  3. enter valid password
  4. click login
- Expected: dashboard opens successfully

### Example 2: Bug report

- Title: `[Checkout] Order button remains disabled after valid address entry`
- Steps:
  1. add product to cart
  2. open checkout
  3. enter valid shipping address
- Actual: order button remains disabled
- Expected: order button becomes enabled

## Quick practice

1. Explain the difference between test scenario and test case.
2. Explain the difference between severity and priority.
3. Explain the difference between retesting and regression.
4. Write a sample bug title for a broken forgot-password link.
5. List the minimum sections you would include in a basic bug report.

## Common mistakes

- Writing vague bug titles
- Missing exact steps to reproduce
- Writing expected result unclearly
- Mixing severity with priority
- Closing testing work without a usable summary of risk

## Where used in SDET/AI

- Jira or bug tracking tools
- test management work
- release decisions
- incident and failure reporting
- evaluation issue tracking in AI systems
