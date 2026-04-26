# Agile, Scrum, and the QA Role

## What it is

Agile is a way of working that delivers software in small iterations.

Scrum is a common Agile framework with:
- roles
- ceremonies
- sprint-based work

## Why it matters

Most QA and SDET work happens inside Agile teams. Interviews often ask how testing fits into a sprint, what Scrum ceremonies are, and how QA collaborates with developers and product people.

## How it works

### Agile at beginner level

Think of Agile as:
- smaller deliverables
- faster feedback
- repeated planning, building, testing, and improving

Instead of waiting a long time for one big release, teams deliver smaller pieces continuously.

### Scrum roles

Product Owner:
- decides business priorities
- clarifies requirements

Scrum Master:
- supports the process
- removes blockers

Development Team:
- builds and tests the product

QA/SDET usually works closely with all of them.

### Common Scrum ceremonies

Sprint Planning:
- team discusses what will be built in the sprint
- QA should ask requirement and testing questions early

Daily Standup:
- short update on progress, blockers, and next work

Sprint Review:
- team shows what was completed

Retrospective:
- team discusses what went well and what should improve

### QA role in Agile

QA is not only the person who tests at the end.

Good QA work inside Agile includes:
- clarifying acceptance criteria early
- finding missing scenarios before coding finishes
- preparing test cases and test data early
- testing continuously during the sprint
- retesting fixes quickly
- supporting release confidence

### Acceptance criteria

Acceptance criteria define what must be true for the story to be considered done.

Example:
- user can log in with valid credentials
- error message appears for wrong password
- login button stays disabled when required fields are empty

These criteria become direct test ideas.

## How I use it

In sprint work, I try to shift left:
- understand the story early
- ask questions before bugs become expensive
- design tests before development is fully complete

## Small examples

### Example 1: Story discussion

Story:
- As a user, I want to reset my password.

QA questions:
- what counts as a valid email
- what message appears for unknown email
- is the reset link one-time use
- does the old link expire

### Example 2: Daily standup update

- yesterday: wrote test scenarios for login and ran API validation
- today: retest fixed bugs and prepare regression checks
- blocker: test environment email service is unstable

## Quick practice

1. What is Agile in simple words?
2. What is Scrum?
3. Name the three common Scrum roles.
4. Name the four common Scrum ceremonies.
5. Why should QA ask questions during sprint planning instead of waiting for execution time?
6. Write three acceptance criteria for a checkout button.

## Common mistakes

- Thinking Agile means no planning
- Thinking QA only tests after development is complete
- Confusing Scrum ceremony names without knowing why they matter
- Ignoring acceptance criteria and testing from guesses

## Where used in SDET/AI

- sprint planning
- story clarification
- shift-left testing
- release confidence discussions
- interview questions about team process
