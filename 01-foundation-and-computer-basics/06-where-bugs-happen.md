# Where Bugs Happen

## What it is

A simple view of where failures appear in software systems.

## Why it matters

A strong SDET does not stop at "test failed." The real skill is finding which layer failed and why.

## How it works

Bug layers:
- Frontend: broken UI, wrong text, hidden button, layout issue
- Backend: wrong logic, wrong status code, wrong response data
- Database: wrong record, missing update, duplicate data
- Integration: one service sends bad data to another
- Infrastructure: env issue, network issue, config issue, pipeline issue

Issue types:
- Functional: feature works incorrectly
- Performance: too slow under load
- Reliability: flaky, unstable, partial failure
- Security: unsafe access, weak validation, exposure risk

These are not the same thing:
- bug layer tells you where the problem may exist
- issue type tells you what kind of problem it is

Example:
- login API returns wrong user role -> backend layer, functional issue
- login API works but takes 20 seconds -> backend layer, performance issue
- login sometimes passes and sometimes fails in CI -> infrastructure or reliability issue

Another useful way to think:
- layer answers "where is the problem?"
- issue type answers "what kind of problem is it?"

## How I use it

When a failure happens, I ask in this order:
1. what exactly is wrong
2. which layer likely owns it
3. what evidence do I have
4. is it functional, performance, reliability, or security
5. what logs, screenshots, network calls, or DB checks can confirm it

This gives a much better bug report than writing only "test failed".

## Small examples

- Button click does nothing -> frontend or API call issue
- Order created in UI but not in DB -> backend, DB, or async issue
- Same test passes locally and fails in CI -> environment or infrastructure issue
- Sensitive data visible to the wrong user -> security issue
- Page works fine for one user but breaks under heavy load -> performance issue

- API returns the wrong discount value -> backend functional issue
- API returns correct data but too slowly under load -> backend performance issue

## Quick practice

1. For each issue, name both the likely layer and the issue type:
   a. login button hidden
   b. response takes 15 seconds
   c. wrong user can see admin data
2. Explain why a flaky test does not always prove a product bug.
3. Write 3 checks you would do before blaming the frontend.

## Common mistakes

- Blaming the UI for backend failures
- Ignoring logs and network evidence
- Not separating functional bugs from environment problems
- Treating flaky tests as product bugs without enough proof
- Jumping to conclusions before checking the failing layer

## Where used in SDET/AI

- Bug triage
- Root cause analysis
- Writing better test coverage
- AI system failure analysis across prompt, retrieval, model, and service layers
