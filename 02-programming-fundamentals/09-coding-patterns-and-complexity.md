# Coding Patterns and Complexity

## What it is

A beginner-friendly intro to the coding ideas often asked in interviews.

## Why it matters

You do not need advanced DSA for every SDET role, but you should recognize the common problem types and discuss efficiency at a basic level.

## How it works

### Core structures

- arrays or lists -> ordered values
- strings -> text processing
- hash map or dictionary -> fast lookup by key
- stack -> last-in-first-out
- queue -> first-in-first-out
- linked list -> nodes connected one after another
- recursion -> function calling itself

Beginner meaning:
- stack feels like a pile of plates
- queue feels like a line of people
- linked list is a chain of connected nodes
- recursion is when a function solves a problem by calling itself on a smaller case

### Searching and sorting

- searching means finding a value
- sorting means ordering values
- common discussion is not exact algorithm depth first, but when a solution is simple or expensive

Example:
- checking whether a user ID exists in a list -> searching
- arranging response times from smallest to largest -> sorting

### Time and space complexity

Time complexity is how work grows as input grows.
Space complexity is how extra memory grows as input grows.

Simple examples:
- one loop over `n` items -> often O(n)
- nested loops over `n` items -> often O(n^2)
- using extra dictionary for lookup -> more space, often faster time

The goal here is not advanced math. The goal is to notice whether your solution grows reasonably or becomes too expensive.

### Common patterns

#### Two pointers

Useful when working from two ends or two positions in one list or string.

Example use case:
- checking a sorted array
- comparing characters from left and right

Very simple idea:
- start one pointer on the left
- start another on the right
- move them based on the condition

#### Sliding window

Useful when checking a moving subset, such as substring or subarray problems.

Example use case:
- longest substring with some condition
- fixed-size average over values

Simple idea:
- keep a current window
- move the window step by step
- update result without recalculating everything from the start

#### Frequency counting

Useful when you care how many times values appear.

```python
text = "aabbc"
counts = {}

for char in text:
    counts[char] = counts.get(char, 0) + 1
```

This is one of the most practical patterns for interviews and validation scripts.

### Recursion basics

Recursion means a function calls itself.

```python
def countdown(n):
    if n == 0:
        return
    print(n)
    countdown(n - 1)
```

You do not need deep recursion mastery now. Just understand the idea and the need for a stopping condition.

## How I use it

I use these ideas for:
- interview coding
- data validation scripts
- duplicate detection
- parsing response content
- summary calculations

Simple rule:
- repeated counting -> frequency map
- duplicate check -> set or dict
- ordered scan problem -> maybe two pointers or sliding window

## Small examples

### Duplicate detection

```python
numbers = [1, 2, 3, 2, 1]
seen = set()

for number in numbers:
    if number in seen:
        print("Duplicate found")
        break
    seen.add(number)
```

### Frequency counting

```python
text = "automation"
counts = {}

for char in text:
    counts[char] = counts.get(char, 0) + 1

print(counts)
```

### Fixed-size window idea

```python
values = [2, 4, 6, 8]
window_sum = values[0] + values[1]
print(window_sum)
```

This is the beginning idea behind sliding window.

## Quick practice

1. Count the frequency of each character in `"automation"`.
2. Find whether a list has duplicates using a set.
3. Explain why a nested loop is often slower than a single loop.
4. Name one problem where sliding window can help and one where frequency counting can help.
5. Explain why recursion needs a stopping condition.

## Common mistakes

- Jumping to complex algorithms too early
- Ignoring time complexity completely
- Memorizing patterns without knowing when to use them
- Using recursion without a clear stopping condition

## Where used in SDET/AI

- interview rounds
- log analysis
- result summarization
- dataset validation
- duplicate and anomaly checks

