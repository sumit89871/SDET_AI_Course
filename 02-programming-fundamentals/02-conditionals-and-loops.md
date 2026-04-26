# Conditionals and Loops

## What it is

Conditionals decide which code runs. Loops repeat code until the work is done.

## Why it matters

Tests constantly make decisions:
- if response is 200, continue
- if login fails, stop
- for each test case, run validation
- retry until success or max attempts

## How it works

### Conditionals

Use `if`, `elif`, and `else` to branch logic.

```python
status_code = 404

if status_code == 200:
    print("Success")
elif status_code == 404:
    print("Not Found")
else:
    print("Unexpected status")
```

Conditions evaluate to `True` or `False`.

```python
response_time = 1.5

if response_time < 2:
    print("Fast enough")
```

Check order matters. Python evaluates conditions from top to bottom, and the first true match wins.

```python
status_code = 500

if status_code >= 400:
    print("Error")
elif status_code >= 500:
    print("Server error")
```

This prints `Error`, not `Server error`, because the first condition already matched.

Use logical operators with conditions:

```python
status_code = 200
response_time = 1.0

if status_code == 200 and response_time < 2:
    print("Good response")
```

### Indentation

Python uses indentation to define code blocks.

```python
if True:
    print("inside block")
```

Bad indentation changes meaning or causes errors.

### `for` loop

Use `for` when you want to go through a collection.

```python
test_cases = ["login", "search", "checkout"]

for test_name in test_cases:
    print(f"Running {test_name}")
```

Use `range()` when you want to repeat based on a number.

```python
for attempt in range(1, 4):
    print(f"Attempt {attempt}")
```

Use `enumerate()` when you want index plus value:

```python
tests = ["login", "search", "checkout"]

for index, test in enumerate(tests, start=1):
    print(index, test)
```

Why `start=1` is used:
- by default, `enumerate()` starts counting from `0`
- `start=1` tells Python to begin counting from `1` instead
- this is useful when you want human-friendly numbering like test 1, test 2, test 3

Compare these two:

```python
tests = ["login", "search", "checkout"]

for index, test in enumerate(tests):
    print(index, test)
```

Output:

```python
0 login
1 search
2 checkout
```

```python
for index, test in enumerate(tests, start=1):
    print(index, test)
```

Output:

```python
1 login
2 search
3 checkout
```

Use `start=0` when you want the real Python index.
Use `start=1` when you want display numbering for users, logs, reports, or question numbers.

### `while` loop

Use `while` when the number of repeats is not fixed yet.

```python
retry_count = 0

while retry_count < 3:
    print("Retrying request")
    retry_count += 1
```

`while` keeps running until the condition becomes false. That is why updating the variable inside the loop matters.

Retry example:

```python
attempt = 1
success = False

while attempt <= 3 and not success:
    print(f"Attempt {attempt}")
    if attempt == 3:
        success = True
    attempt += 1
```

### `break` and `continue`

```python
for code in [200, 200, 500, 200]:
    if code == 500:
        break
    print(code)
```

```python
for code in [200, 404, 500]:
    if code == 404:
        continue
    print(code)
```

`break` stops the loop completely. `continue` skips only the current iteration.

## How I use it

I use conditionals for:
- checking response codes
- validating field values
- choosing different actions for different environments

I use loops for:
- running many test cases
- processing JSON arrays
- checking multiple records
- retries and polling

## Small examples

```python
users = ["alice", "bob", "charlie"]

for user in users:
    if user == "bob":
        print("Found the target user")
```

```python
attempt = 1

while attempt <= 3:
    print(f"Attempt {attempt}")
    attempt += 1
```

```python
results = ["passed", "passed", "failed", "passed"]

for result in results:
    if result == "failed":
        print("Stop and investigate")
        break
```

```python
response = {"status": 200, "message": "ok"}

for key, value in response.items():
    print(key, value)
```

## Quick practice

1. Write an `if / elif / else` block for status codes `200`, `404`, and everything else.
2. Use a `for` loop to print all failed tests from a list like `["passed", "failed", "passed"]`.
3. Use a `while` loop to print retry attempts from 1 to 3.
4. Use `enumerate()` to print test number and test name from a list.
5. Write a retry loop that stops early when success becomes `True`.

## Common mistakes

- Bad indentation
- Infinite `while` loops
- Using `break` too early
- Writing long nested `if` blocks when a simpler structure would work
- Forgetting loop variables need to change in `while`

## Where used in SDET/AI

- retries
- test data iteration
- result filtering
- conditional validation logic
- polling async systems
