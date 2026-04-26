# SDLC and STLC

## What it is

These are two related flows:
- SDLC = Software Development Life Cycle
- STLC = Software Testing Life Cycle

SDLC is the larger product-building flow.
STLC is the testing-focused flow inside that larger process.

## Why it matters

Beginners often learn tools first and miss where testing work fits. In real teams, testing does not happen only at the end. It starts when requirements and designs are being discussed.

## How it works

### SDLC

SDLC is the broad software journey from idea to release and maintenance.

A simple SDLC view:
1. requirement gathering
2. planning
3. design
4. development
5. testing
6. release
7. maintenance

What QA should care about in each part:
- requirements -> check clarity and missing cases
- design -> think about risks and testability
- development -> clarify expected behavior early
- testing -> verify behavior and log issues
- release -> support go/no-go confidence
- maintenance -> verify fixes and regressions

### STLC

STLC is the testing workflow.

A simple STLC view:
1. requirement analysis
2. test planning
3. test case design
4. test environment and data setup
5. test execution
6. defect reporting and retesting
7. test closure or summary

Simple difference:
- SDLC asks how software is built and delivered
- STLC asks how testing is planned, designed, executed, and closed

### Requirement analysis in testing

This is where good testing starts.

Questions a tester should ask:
- what exactly should happen
- what should not happen
- what inputs are valid
- what validations exist
- what happens on failure
- what is the expected behavior for empty, wrong, duplicate, or large input

### Test planning

This is not heavy paperwork for beginners. At your level, think of it as deciding:
- what to test
- what not to test right now
- what environments are needed
- what risks matter most
- who is doing what

## How I use it

I use SDLC to understand where the feature is in delivery.
I use STLC to structure my own QA work instead of testing randomly.

## Small examples

### Example 1: Login feature in SDLC

- requirement: user should log in with valid email and password
- design: decide validations and error messages
- development: build form, API, DB checks
- testing: verify valid and invalid login behavior
- release: ship after major issues are resolved

### Example 2: Login feature in STLC

- requirement analysis: what counts as valid and invalid login
- planning: browser, environment, test data needed
- test design: create happy path, wrong password, empty field tests
- execution: run tests
- defects: log message mismatch or login failure
- closure: summarize pass/fail and open risks

## Quick practice

1. Explain the difference between SDLC and STLC in two lines.
2. Name the main steps in SDLC.
3. Name the main steps in STLC.
4. During requirement analysis, what three questions would you ask for a login feature?
5. Why is testing not only the last phase of the work?

## Common mistakes

- Thinking QA starts only after coding ends
- Memorizing SDLC and STLC names without understanding the actual work
- Skipping requirement analysis and jumping directly to execution
- Treating testing as only "run test cases"

## Where used in SDET/AI

- release planning discussions
- feature readiness reviews
- test strategy and execution planning
- interview answers about QA process
