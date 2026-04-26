# Files, Exceptions, Modules, and Packages

## What it is

These are the basics that let your code read data, handle errors, and stay organized.

## Why it matters

Automation scripts read files, import helpers, and face runtime failures all the time. If you do not handle these well, small issues become hard crashes.

## How it works

### File handling

Use `open()` to read or write files.

Read a full file:

```python
with open("sample.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)
```

`with` closes the file automatically.

Write to a file:

```python
with open("output.txt", "w", encoding="utf-8") as file:
    file.write("Test run completed")
```

What `"w"` does:
- creates the file if it does not exist
- removes old content if the file already exists
- writes new content from the beginning

Example:

```python
# old file content:
# Old line

with open("output.txt", "w", encoding="utf-8") as file:
    file.write("Test run completed")

# new file content:
# Test run completed
```

Append to a file:

```python
with open("output.txt", "a", encoding="utf-8") as file:
    file.write("\nSecond line")
```

What `"a"` does:
- creates the file if it does not exist
- keeps the old content if the file already exists
- adds new content at the end

Example:

```python
# old file content:
# Test run completed

with open("output.txt", "a", encoding="utf-8") as file:
    file.write("\nSecond line")

# new file content:
# Test run completed
# Second line
```

Useful file modes:
- `"r"` -> read
- `"w"` -> write and replace old content
- `"a"` -> append

### Exceptions

Exceptions are runtime errors.

```python
try:
    value = int("abc")
except ValueError:
    print("Could not convert to number")
```

Flow:
1. code inside `try` runs
2. if an exception happens, Python jumps to matching `except`
3. the program can continue instead of crashing immediately

Common exceptions:
- `ValueError` -> happens when the value is the wrong form for the operation
- `TypeError` -> happens when the data type is not suitable for the operation
- `KeyError` -> happens when a dictionary key is missing
- `IndexError` -> happens when you try to access a list or tuple index that does not exist
- `FileNotFoundError` -> happens when Python cannot find the file path you asked for

Catch the error object if needed:

```python
try:
    number = int("hello")
except ValueError as error:
    print("Problem:", error)
```

You can raise your own error too:

```python
def validate_status(code):
    if code < 200 or code > 299:
        raise ValueError("Status is not successful")
```

What `raise` means:
- `raise` tells Python to create an error on purpose
- you use it when your code detects a condition that should not be accepted
- this is useful when the input is wrong, validation fails, or a required field is missing

Simple flow:
1. your code checks a condition
2. if the condition is bad, `raise` stops normal flow at that point
3. Python looks for a matching `except`
4. if no matching `except` is found, the program stops with that error

Beginner example:

```python
def validate_age(age):
    if age < 18:
        raise ValueError("Age must be 18 or more")
    print("Valid age")
```

```python
try:
    validate_age(15)
except ValueError as error:
    print(error)
```

Output:

```python
Age must be 18 or more
```

Why this matters:
- instead of letting bad data continue silently
- you stop the program at the exact place where the problem is found
- this makes debugging and validation clearer

Simple `finally` example:

```python
try:
    print("trying")
finally:
    print("this runs at the end")
```

What `finally` means:
- code inside `finally` runs at the end no matter what happened before
- it runs whether the `try` block succeeds or fails
- it is commonly used for cleanup work

Typical use cases:
- closing a file
- closing a browser
- closing a database connection
- printing final cleanup logs

Beginner example:

```python
try:
    print("Step 1")
    value = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero")
finally:
    print("Cleanup always runs")
```

Output:

```python
Step 1
Cannot divide by zero
Cleanup always runs
```

Simple rule:
- `raise` -> create an error when your code finds a problem
- `except` -> handle an error
- `finally` -> run cleanup code at the end anyway

### Modules

A module is a Python file you import from another file.

```python
import json
import re
from pathlib import Path
```

Example:

```python
# helpers.py
def say_hello():
    print("Hello")


# main.py
from helpers import say_hello

say_hello()
```

Common import styles:

```python
import json
from pathlib import Path
```

What is the difference:
- `import json` imports the whole module
- `from pathlib import Path` imports only the `Path` name from the `pathlib` module

How you use them:

```python
import json

data = json.loads('{"name": "Sumit"}')
print(data)
```

Here you must write `json.loads(...)` because `json` is the module name.

```python
from pathlib import Path

file_path = Path("data") / "users.json"
print(file_path)
```

Here you can write `Path(...)` directly because you imported that name directly.

Simple rule:
- `import module_name` -> use `module_name.something`
- `from module_name import Something` -> use `Something` directly

Why both styles exist:
- `import json` is clear because you always know the function came from `json`
- `from pathlib import Path` is shorter when one name is used often

### Packages

A package is a folder that groups related modules.

Think:
- one file -> module
- folder of related files -> package

This matters because automation frameworks are usually split into many files, not written in one script.

## How I use it

I use files for:
- test data
- logs
- config values

I use exceptions for:
- bad input
- missing fields
- failed validations
- clearer error reporting

I use modules and packages for:
- reusable helpers
- cleaner structure
- separating test logic from utility logic

## Small examples

```python
from pathlib import Path

path = Path("data") / "users.json"
print(path)
```

```python
user = {"name": "Asha"}

try:
    print(user["email"])
except KeyError:
    print("Email field is missing")
```

```python
with open("sample.txt", "w", encoding="utf-8") as file:
    file.write("hello")

with open("sample.txt", "r", encoding="utf-8") as file:
    print(file.read())
```

```python
def load_timeout(value):
    try:
        return int(value)
    except ValueError:
        return 30
```

## Quick practice

1. Write a file named `demo.txt` and then read it back.
2. Write a `try/except` block for dividing by zero.
3. Write a small function that raises `ValueError` if status code is not in the 2xx range.
4. Explain the difference between a module and a package in your own words.
5. Write one example using append mode `"a"`.

## Common mistakes

- Opening files without closing them
- Catching every exception blindly
- Writing all code in one large file
- Using imports without understanding what they bring in
- Replacing file content by mistake with `"w"` when you meant `"a"`

## Where used in SDET/AI

- reading test data
- handling failed assertions and bad inputs
- organizing test frameworks
- loading prompt datasets
- storing reports and logs
