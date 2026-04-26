# Testing Levels, Types, and Strategy

## What it is

This topic separates three ideas beginners often mix together:
- test level
- testing type
- testing strategy

## Why it matters

If these ideas stay mixed, it becomes hard to decide what to test and why. You may hear words like smoke, regression, integration, system, and performance in the same meeting. They are not all the same category.

## How it works

### Test levels

Unit testing:
- tests a small piece like one function or method
- usually done close to code

Integration testing:
- checks whether components work together
- example: UI -> API -> database flow

System testing:
- checks the complete application as a whole

Acceptance testing:
- checks whether the feature satisfies business needs or acceptance criteria

### Common testing types

Functional testing:
- checks whether the feature works correctly

Smoke testing:
- quick confidence check that main flows are working

Sanity testing:
- focused check after a small change or bug fix

Regression testing:
- checks whether old working areas are still working after changes

Exploratory testing:
- tester actively explores behavior without following only fixed steps

Usability testing:
- checks ease of use and clarity

Performance testing:
- checks speed, stability, or behavior under load

Security testing:
- checks unsafe access, weak validation, data exposure, and related risks

Compatibility testing:
- checks different browsers, devices, OS combinations, or environments

### Strategy thinking at beginner level

You do not need a heavy strategy document yet. You do need to think:
- what is high risk
- what is most important to verify first
- what must be smoke tested
- what needs deeper regression later
- what should be manual vs automated

### BDD style at beginner level

BDD stands for Behavior-Driven Development.

Simple beginner understanding:
- write scenarios in a more readable business style
- focus on system behavior
- describe what user does and what should happen

A common BDD format looks like this:

```gherkin
Scenario: Successful login
  Given user is on login page
  When user enters valid username and password
  Then user should land on home page
```

Important:
- BDD is a style of writing and thinking about behavior
- Cucumber is a tool often used to run BDD-style scenarios
- BDD is not required for every project

Why teams use it:
- scenarios become easier to read
- QA, developer, and business people can discuss the same flow
- it creates a common language for expected behavior

### Smoke vs sanity vs regression

Simple distinction:
- smoke -> is the build stable enough for deeper testing
- sanity -> did this specific fix/change work
- regression -> did the change break anything else

## How I use it

I first ask which level I am testing, then which testing type is appropriate, then how deep I should go based on risk and time.

## Small examples

### Example 1: Login fix

Bug fixed:
- wrong password message was not shown

Possible testing:
- sanity -> verify the exact fix
- regression -> verify valid login, locked user, remember me, logout flow

### Example 2: Checkout release

High priority checks:
- smoke -> app opens, login works, add to cart works, checkout works
- functional -> coupon, payment, order summary, confirmation
- compatibility -> browser differences
- performance -> page speed under load if needed

## Quick practice

1. Explain unit, integration, system, and acceptance testing in simple words.
2. Explain the difference between smoke, sanity, and regression testing.
3. Give one example of functional testing and one of performance testing.
4. Why is exploratory testing still useful even when test cases exist?
5. For a login page, which checks would you keep in smoke testing?

## Common mistakes

- Mixing test level and testing type as if they are the same
- Treating smoke and regression as identical
- Trying to run full regression for every tiny change
- Ignoring risk and testing everything with equal depth

## Where used in SDET/AI

- release planning
- test suite design
- deciding automation scope
- explaining QA approach in interviews
