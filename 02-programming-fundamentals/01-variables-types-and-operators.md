# Variables, Types, and Operators

## What it is

Variables store values. Data types describe what kind of value is stored. Operators let you compare, combine, or change values.

## Why it matters

In automation work, variables store URLs, test data, expected values, tokens, status codes, response times, and file paths. If types are unclear, code breaks in simple places.

## How it works

### Variables

A variable is just a named reference to a value.

```python
status_code = 200
base_url = "https://api.example.com"
is_active = True
response_time = 1.42
```

Python does not ask you to declare the type separately.

```python
count = 5
count = "five"
```

This is allowed, but in real automation code you should avoid changing one variable from one meaning to another too often.

### Naming rules

Good Python names are clear and simple.

```python
base_url = "https://api.example.com"
max_retries = 3
is_logged_in = False
```

Avoid names like:

```python
x = 10
a1 = "test"
temp = 200
```

### Common data types

- `str` -> text
- `int` -> whole numbers
- `float` -> decimal numbers
- `bool` -> `True` or `False`
- `None` -> no value yet

```python
name = "Sumit"
count = 10
price = 15.75
is_valid = True
error_message = None
```

Use `type()` to inspect a value:

```python
print(type(name))      # <class 'str'>
print(type(count))     # <class 'int'>
```

### Type conversion

Type conversion means changing one type to another.

```python
status = "200"
status_number = int(status)
print(status_number + 1)   # 201
```

```python
response_time = 1.5
text_value = str(response_time)
print(text_value)          # "1.5"
```

This is especially important when printing or joining values.

```python
name = "Sumit"
city = "Chennai"
roll_no = 21

print(name + city + str(roll_no))   # SumitChennai21
```

Why `str(roll_no)` is needed:
- `name` and `city` are text values
- `roll_no` is an integer
- `+` can join text with text, but it cannot join text with an integer directly

Another clean option is an f-string:

```python
print(f"{name}{city}{roll_no}")
```

If you want spaces:

```python
print(f"{name} {city} {roll_no}")   # Sumit Chennai 21
```

Be careful:

```python
# int("hello")   # this would raise ValueError
```

### Operators

Basic operator groups:
- arithmetic: `+`, `-`, `*`, `/`, `%`
- comparison: `==`, `!=`, `>`, `<`, `>=`, `<=`
- logical: `and`, `or`, `not`
- assignment: `=`, `+=`, `-=`

```python
status = 200
is_success = status >= 200 and status < 300
print(is_success)
```

Operator meaning in simple words:
- `=` puts a value into a variable
- `==` checks whether two values are equal
- `and` means both conditions must be true
- `or` means at least one condition must be true
- `not` flips true to false or false to true

Arithmetic example:

```python
total_tests = 10
failed_tests = 2
passed_tests = total_tests - failed_tests
print(passed_tests)
```

Comparison example:

```python
status_code = 404
print(status_code == 404)   # True
print(status_code != 200)   # True
```

Logical example:

```python
status_code = 200
response_time = 1.2

is_good_response = status_code == 200 and response_time < 2
print(is_good_response)
```

### `None`

`None` means "no value yet" or "nothing available".

```python
error_message = None

if error_message is None:
    print("No error yet")
```

Use `is None` instead of `== None`.

## How I use it

I use variables to store:
- test input
- expected output
- API endpoint values
- retry counts
- environment configuration

I use data types to:
- store the right kind of value
- avoid type mismatch bugs
- convert values when needed

I use operators for:
- assertions
- filters
- branching logic
- counters and metrics

## Small examples

```python
username = "sumit"
attempt_count = 3
has_token = False

print(username.upper())
print(attempt_count + 1)
print(has_token == False)
```

```python
expected_status = 201
actual_status = 201
print(actual_status == expected_status)   # True
```

```python
base_retry = 2
base_retry += 1
print(base_retry)   # 3
```

```python
response_size = 0
has_data = response_size > 0
print(has_data)   # False
```

```python
timeout = None
if timeout is None:
    timeout = 30
print(timeout)
```

## Quick practice

1. Create variables for `base_url`, `status_code`, `timeout`, `is_logged_in`, and `error_message`. Print their values and types.
2. Convert `"404"` into an integer and check whether it is a client error code.
3. Write a small script that stores two response times and prints which one is faster.
4. Create a variable with `None` and then replace it with a real value.
5. Write an expression that returns `True` only when status code is `200` and response time is below `2`.

## Common mistakes

- Mixing string numbers and real numbers
- Joining `str` and `int` directly with `+`
- Using `=` when you mean `==`
- Forgetting that Python is case-sensitive
- Naming variables badly, like `a`, `x1`, `temp2`
- Using `== None` instead of `is None`
- Forgetting type conversion before math or comparison

## Where used in SDET/AI

- request payloads
- assertion values
- config files
- metrics and counters
- prompt and model settings
