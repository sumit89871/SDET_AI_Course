# Functions and Scope

## What it is

Functions are reusable blocks of code. Scope decides where a variable can be used.

## Why it matters

Without functions, test code becomes repeated and hard to maintain. Scope matters because many bugs come from reading or changing the wrong variable.

## How it works

Define a function with `def`:

```python
def greet():
    print("Hello")
```

Call it with parentheses:

```python
greet()
```

Calling a function means telling Python to execute the code inside it.

```python
def greet():
    print("Hello")


greet()   # function call
```

Functions can take inputs called parameters:

```python
def check_status(code):
    if code == 200:
        return "OK"
    return "Not OK"
```

Functions can return values:

```python
result = check_status(200)
print(result)
```

One function can call another function.

```python
def get_status_message(code):
    if code == 200:
        return "OK"
    return "NOT OK"


def print_status_message(code):
    message = get_status_message(code)
    print(f"Status message: {message}")


print_status_message(200)
```

This is important because real automation code is usually built from small helper functions calling other helper functions.

Default parameters:

```python
def build_url(path, base_url="https://api.example.com"):
    return f"{base_url}{path}"
```

### `*args`

`*args` lets a function accept many positional values without fixing the exact count in advance.

Simple meaning:
- `*` collects extra positional arguments
- `args` is just a variable name
- inside the function, `args` behaves like a tuple

Example:

```python
def add_numbers(*args):
    print(args)
    return sum(args)


print(add_numbers(2, 3))
print(add_numbers(2, 3, 4, 5))
```

Output:

```python
(2, 3)
5
(2, 3, 4, 5)
14
```

How this works:
1. `add_numbers(2, 3)` sends two values
2. Python collects them into `args`
3. inside the function, `args` becomes `(2, 3)`
4. `sum(args)` adds all values

Important point:
- `args` is a tuple
- so you can loop through it

```python
def print_names(*args):
    for name in args:
        print(name)


print_names("Sumit", "Asha", "Rahul")
```

Output:

```python
Sumit
Asha
Rahul
```

Why `*args` is useful:
- when you do not know how many inputs will come
- when you want one function to work for many input counts
- when writing flexible helper functions

Simple rule:
- normal parameter -> fixed number of inputs
- `*args` -> flexible number of positional inputs

Functions can return more than one value by returning a tuple.

```python
def get_result():
    return True, "Request succeeded"


success, message = get_result()
print(success)
print(message)
```

Local scope means a variable exists only inside the function.

```python
def show_name():
    name = "Sumit"
    print(name)
```

Global variables exist outside functions, but use them carefully.

### Calling from the main block

Many Python files use this pattern:

```python
def run_demo():
    print("Running demo")


if __name__ == "__main__":
    run_demo()
```

What this means:
- `run_demo()` is a normal function
- the `if __name__ == "__main__":` block runs when you execute this file directly
- this is often used as the starting point of the script

In simple terms, this is the main function area of many Python scripts.

### How to start in a blank IDE

If you are given a blank file, a clean beginner-friendly pattern is:

```python
def helper_function():
    print("Do some work")


def main():
    helper_function()


if __name__ == "__main__":
    main()
```

Where your code should go:
- put reusable logic inside functions
- put the starting flow of the program inside `main()`
- put `if __name__ == "__main__":` at the bottom

Simple working order in a blank IDE:
1. write helper functions first
2. write `main()` after that
3. call `main()` from the `if __name__ == "__main__":` block

This keeps the file clean and makes it easier to test or reuse functions later.

## How I use it

I write functions for:
- request builders
- response validators
- reusable assertions
- data cleanup helpers

Good function design:
- clear name
- one simple job
- clean input and output
- return useful values instead of only printing

## Small examples

```python
def is_success(code):
    return 200 <= code < 300


print(is_success(201))   # True
```

```python
def extract_email(user):
    return user.get("email", "missing@example.com")
```

```python
def build_headers(token):
    return {"Authorization": f"Bearer {token}"}


def send_fake_request(token):
    headers = build_headers(token)
    print("Sending request with headers:", headers)


send_fake_request("abc123")
```

```python
def validate_user(user):
    if "name" not in user:
        return False
    if "email" not in user:
        return False
    return True


def main():
    sample_user = {"name": "Asha", "email": "asha@example.com"}
    print(validate_user(sample_user))


if __name__ == "__main__":
    main()
```

## Quick practice

1. Write a function `greet_user(name)` that prints `Hello, <name>`.
2. Write a function `build_full_url(base_url, path)` that returns the combined URL.
3. Write one function `is_success(code)` and another function `print_result(code)` where `print_result` calls `is_success`.
4. Write a `main()` function that creates a sample response dictionary and passes it to a validation function.
5. Write a function that returns both `is_valid` and `message`.

## Common mistakes

- Printing instead of returning when the caller needs a value
- Using too many parameters
- Hardcoding values inside the function
- Reusing global variables too much
- Forgetting to call the function after defining it
- Not understanding that one function can call another function

## Where used in SDET/AI

- helper methods
- fixtures and utilities
- validation logic
- prompt scoring helpers
