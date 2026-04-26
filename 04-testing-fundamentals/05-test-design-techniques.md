# Test Design Techniques

## What it is

Test design techniques help you choose smarter scenarios instead of testing random values.

For beginners, the most useful ones are:
- equivalence partitioning
- boundary value analysis
- decision table thinking
- state transition thinking

## Why it matters

You usually cannot test every possible input. These techniques help you cover more risk with fewer but better test cases.

## How it works

### Equivalence partitioning

Idea:
- group similar inputs into buckets
- test one representative value from each bucket

Example:
- age field accepts 18 to 60

Possible partitions:
- less than 18 -> invalid
- 18 to 60 -> valid
- greater than 60 -> invalid

Instead of testing every number, choose a few good representatives:
- 15
- 25
- 65

### Boundary value analysis

Idea:
- bugs often happen at the edges
- test around minimum and maximum limits

Example:
- password length must be 8 to 20

Useful values:
- 7
- 8
- 9
- 19
- 20
- 21

### Decision table thinking

Useful when multiple conditions combine.

Example:
- login allowed only if account is active and password is correct

Conditions:
- account active: yes or no
- password correct: yes or no

Expected results:
- yes + yes -> login success
- yes + no -> error
- no + yes -> blocked
- no + no -> blocked

### State transition thinking

Useful when behavior depends on current state.

Example:
- order status flow: created -> paid -> shipped -> delivered

Test idea:
- valid transitions should work
- invalid transitions should be blocked

Example invalid case:
- delivered -> paid

## How I use it

If I see ranges, I use boundary thinking.
If I see categories, I use equivalence partitions.
If I see multiple business rules together, I use decision tables.
If I see status changes, I use state thinking.

## Small examples

### Example 1: Quantity field

Rule:
- quantity allowed from 1 to 5

Boundary values:
- 0, 1, 2, 4, 5, 6

### Example 2: Discount rule

Rule:
- discount applies only for premium users on orders above 1000

Good decision table idea:
- premium + amount above 1000
- premium + amount below 1000
- normal user + amount above 1000
- normal user + amount below 1000

### Example 3: Account lock

State idea:
- active -> locked after repeated failures
- locked user should not log in even with correct password until reset

## Quick practice

1. What is equivalence partitioning in simple words?
2. What is boundary value analysis in simple words?
3. For a field that accepts values from 100 to 500, list useful boundary values.
4. For a coupon that works only on weekends for premium users, why is a decision table useful?
5. Give one example where state transition testing makes sense.

## Common mistakes

- Testing only one valid value and one invalid value
- Missing just-below and just-above boundary values
- Not noticing when multiple conditions combine
- Ignoring system state changes across steps

## Where used in SDET/AI

- test case optimization
- API input validation
- workflow and status testing
- prompt guardrail and policy testing
