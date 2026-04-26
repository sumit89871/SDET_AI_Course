# Cheatsheet

## SDLC and STLC

- SDLC = full software delivery flow
- STLC = testing-focused flow inside delivery
- SDLC steps: requirements, planning, design, development, testing, release, maintenance
- STLC steps: requirement analysis, planning, test design, setup, execution, defect reporting, closure

## Agile and Scrum

- Agile = iterative delivery with fast feedback
- Scrum = common Agile framework
- roles: Product Owner, Scrum Master, Development Team
- ceremonies: sprint planning, daily standup, sprint review, retrospective
- QA should ask requirement questions early

## Test levels

- unit -> small code piece
- integration -> components working together
- system -> full application behavior
- acceptance -> business requirement validation

## Common testing types

- functional -> feature correctness
- smoke -> quick build confidence
- sanity -> focused check after small change
- regression -> old working areas still work
- exploratory -> active learning-based testing
- usability -> ease of use
- performance -> speed and stability
- security -> access and protection risks
- compatibility -> browsers/devices/environments

## Scenario thinking

- happy path -> ideal main flow
- positive -> valid input behavior
- negative -> invalid input behavior
- edge case -> boundaries or unusual realistic cases

## Test design techniques

- equivalence partitioning -> test one value from each input bucket
- boundary value analysis -> test around minimum and maximum limits
- decision table -> test combinations of conditions
- state transition -> test valid and invalid status changes

## Artifacts and bug reporting

- scenario = high-level thing to verify
- test case = detailed steps and expected result
- severity = impact level
- priority = fix urgency
- retesting = verify specific fix
- regression = verify other impacted areas still work

## Good bug report basics

- title
- environment
- steps
- actual result
- expected result
- severity
- priority
- evidence
