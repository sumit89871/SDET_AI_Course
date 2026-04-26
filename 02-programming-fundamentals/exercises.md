# Exercises

## Basic understanding

1. Create variables for a base URL, timeout, and login status. Print their types.
2. Write an `if` block that prints `Success` for 2xx codes and `Failure` otherwise.
3. Explain when you would choose list, dict, tuple, and set.
4. Explain the difference between a function parameter and a return value.
5. Explain class vs object in simple words.
6. Explain how tuple is different from list, and when tuple is the better choice.

## Hands-on coding

1. Write a function `is_success(code)` that returns `True` for status codes from 200 to 299.
2. Given a list of status codes, print only the failures using a loop.
3. Given a list of result dictionaries, create a new list containing only failed test names.
4. Read a small text file and print its content using `with open(...)`.
5. Write a `try/except` block that catches `ValueError` when converting `"abc"` to `int`.
6. Create a simple class `ApiResponse` with `status_code` and `message`, then add a method that returns whether it is successful.
7. Create a dictionary for an API response, add one new key, and safely read one missing key with `.get()`.

## Interview-style thinking

1. Why is dictionary one of the most important Python structures in API testing?
2. When would you use a `while` loop instead of a `for` loop in automation?
3. What is the difference between list comprehension and a normal loop?
4. Why does Java still matter for SDET interviews if you are using Python day to day?
5. Why can a simple frequency-count dictionary solve many interview problems?
