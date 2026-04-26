# Collections and Strings

## What it is

Collections store multiple values. Strings store text.

## Why it matters

Most automation data is not a single value. You usually work with:
- list of test cases
- dictionary of API response fields
- set of unique IDs
- tuple of fixed values
- strings for URLs, JSON fields, messages, logs, and assertions

If you choose the wrong structure, code becomes harder to write and debug.

## How it works

### List

A list is:
- ordered
- mutable, which means you can change it
- good when position matters or when values will grow and change

Create a list:

```python
tests = ["login", "search", "checkout"]
numbers = [10, 20, 30]
mixed = ["api", 200, True]
empty_list = []
```

Access list items by index:

```python
print(tests[0])    # first item
print(tests[1])    # second item
print(tests[-1])   # last item
```

Update a list:

```python
tests[1] = "profile"
print(tests)
```

Common list operations:

```python
tests.append("logout")          # add one item at the end
tests.insert(1, "signup")       # add at a specific position
tests.remove("signup")          # remove by value
last_item = tests.pop()         # remove and return last item
count = len(tests)              # number of items
tests.sort()                    # sort in place
print("login" in tests)         # check whether a value exists
print(tests.count("login"))     # count how many times a value appears
print(tests.index("search"))    # find the position of a value
```

What these extra list operations do:
- `"login" in tests` -> returns `True` if that value is present in the list
- `tests.count("login")` -> tells how many times that value appears
- `tests.index("search")` -> gives the index position of that value

Important point:
- lists and tuples share some operations like `in`, `count()`, and `index()`
- but lists also support changing methods like `append()`, `insert()`, `remove()`, and `pop()`
- tuples do not support those changing methods because tuples are immutable

Loop through a list:

```python
for test in tests:
    print(test)
```

When to use a list:
- many test cases
- many response items
- ordered steps
- values that can change

### Tuple

A tuple is:
- ordered
- immutable in normal use, which means you should not change it
- good for fixed values

Create a tuple:

```python
browser_size = (1920, 1080)
api_pair = ("GET", "/users")
empty_tuple = ()
```

Important beginner case: one-item tuple

```python
not_a_tuple = ("api")
real_tuple = ("api",)
```

Without the comma, Python treats it as a normal string inside parentheses.

Access tuple items:

```python
print(browser_size[0])
print(browser_size[-1])
```

Common tuple operations:

```python
print(len(browser_size))           # total number of items
print("GET" in api_pair)           # check whether a value exists
print(api_pair.count("GET"))       # count how many times a value appears
print(api_pair.index("/users"))    # find the position of a value
```

What each operation does:
- `len(browser_size)` -> tells how many items are inside the tuple
- `"GET" in api_pair` -> returns `True` if the value is present
- `api_pair.count("GET")` -> counts repeated values
- `api_pair.index("/users")` -> gives the index position of that value

Important point:
- tuples have fewer methods than lists because tuples are immutable
- since they are not meant to change, operations like `append()` and `remove()` do not exist for tuples

Tuples do not support changing items like this:

```python
# browser_size[0] = 1366   # this would fail
```

Can you add items to a tuple?
- not directly
- tuples are immutable, so methods like `append()` do not exist
- if you want an extra item, you create a new tuple

Example:

```python
api_pair = ("GET", "/users")
new_api_pair = api_pair + ("v1",)
print(new_api_pair)
```

Output:

```python
('GET', '/users', 'v1')
```

Important:
- the original tuple does not change
- Python creates a new tuple with the old values plus the new value

Another way is:
- convert tuple to list
- change the list
- convert it back to tuple

```python
browser_size = (1920, 1080)
temp_list = list(browser_size)
temp_list.append(1440)
browser_size = tuple(temp_list)
print(browser_size)
```

Use tuple when:
- values are fixed
- you do not expect regular changes

Use list when:
- you need to add, remove, or update items often

So tuple values are usually defined at creation time, but they are not forced to be only hard-coded.
You can build a new tuple from existing values whenever needed.

When to use a tuple:
- width and height
- username and role pair
- fixed config pair
- returning multiple values from a function

### Dictionary

A dictionary stores key-value pairs.

This is one of the most important Python structures in automation because JSON objects usually map directly to dictionaries.

Create a dictionary:

```python
response = {
    "status": 200,
    "message": "success",
    "data": {"id": 1}
}

empty_dict = {}
```

Access values:

```python
print(response["status"])
print(response.get("message"))
```

Use `.get()` when the key might be missing:

```python
print(response.get("error", "No error field"))
```

What this means:
- `"error"` is the key you want to read
- `"No error field"` is the default value to return if that key does not exist

Example when the key is missing:

```python
response = {"status": 200, "message": "ok"}

print(response.get("error", "No error field"))
```

Output:

```python
No error field
```

Why this is useful:
- sometimes API responses do not contain every key
- `.get()` lets your code continue safely
- if the key is missing, Python returns the default value instead of failing

Compare this with direct access:

```python
print(response["error"])
```

This would raise an error if `"error"` is not present.

Example when the key exists:

```python
response = {"status": 400, "error": "Invalid token"}

print(response.get("error", "No error field"))
```

Output:

```python
Invalid token
```

Simple rule:
- use `response["key"]` when you are sure the key exists
- use `response.get("key")` when the key may or may not exist
- use `response.get("key", default_value)` when you want a safe fallback value

Update a dictionary:

```python
response["status"] = 201
response["user"] = "sumit"
```

How adding works in a dictionary:
- dictionaries do not use `append()`
- to add a new item, give a new key and its value
- if the key already exists, the value gets updated

Example:

```python
response = {"status": 200, "message": "ok"}

response["user"] = "sumit"      # add new key-value pair
response["status"] = 201        # update existing key

print(response)
```

Output:

```python
{'status': 201, 'message': 'ok', 'user': 'sumit'}
```

You can also add multiple items with `update()`:

```python
response.update({"token": "abc123", "env": "qa"})
print(response)
# {'status': 201, 'message': 'ok', 'user': 'sumit', 'token': 'abc123', 'env': 'qa'}
```

Simple rule:
- list uses `append()` because it adds by position
- dictionary adds by `key = value`
- dictionary updates many values with `.update()`

Common dictionary operations:

```python
print(response.keys())          # all keys
print(response.values())        # all values
print(response.items())         # key-value pairs
print("status" in response)     # check if key exists
removed = response.pop("user")  # remove by key
```

Simple meaning of each:
- `.keys()` -> gives only the keys
- `.values()` -> gives only the values
- `.items()` -> gives both key and value together

Example:

```python
response = {"status": 200, "message": "ok"}

print(response.keys())
print(response.values())
print(response.items())
```

Loop versions:

```python
for key in response.keys():
    print(key)
```

```python
for value in response.values():
    print(value)
```

```python
for key, value in response.items():
    print(key, value)
```

When to use which:
- use `.keys()` when you want field names only
- use `.values()` when you want stored values only
- use `.items()` when you want both together

Loop through a dictionary:

```python
for key, value in response.items():
    print(key, value)
```

Why `.items()` is used:
- a dictionary stores data as `key: value` pairs
- `.items()` gives both parts together in each loop cycle
- that is why Python can unpack them into `key` and `value`

Example:

```python
response = {"status": 200, "message": "ok"}

for key, value in response.items():
    print(key, value)
```

Output:

```python
status 200
message ok
```

Why not treat it like a list or array:
- a list uses positions like `0`, `1`, `2`
- a dictionary uses keys like `"status"` and `"message"`
- so dictionary access is based on key, not position

This works:

```python
print(response["status"])   # 200
```

This does not mean the same thing:

```python
# print(response[0])   # wrong for this dictionary
```

If you loop over a dictionary without `.items()`, Python gives only the keys:

```python
for key in response:
    print(key)
```

Output:

```python
status
message
```

Use:
- `response` or `response.keys()` when you need only keys
- `response.values()` when you need only values
- `response.items()` when you need both key and value

When to use a dictionary:
- API response data
- request payload
- config values
- test metadata

### Set

A set stores unique values only.

It is:
- unordered
- useful for removing duplicates
- useful for quick membership checks

Create a set:

```python
user_ids = {101, 102, 103}
empty_set = set()
```

Important beginner case:

```python
wrong_empty = {}
correct_empty = set()
```

`{}` creates an empty dictionary, not an empty set.

Common set operations:

```python
user_ids.add(104)
user_ids.add(104)       # duplicate still stays one time only
user_ids.remove(104)
print(101 in user_ids)
print(len(user_ids))
```

Does set have a search method?
- not a separate method like `search()`
- to check whether a value exists in a set, use `in`
- this is the normal and fastest beginner-friendly way to search in a set

Example:

```python
user_ids = {101, 102, 103}

print(101 in user_ids)   # True
print(999 in user_ids)   # False
```

Important:
- set does not support indexing like `user_ids[0]`
- set is mainly used for uniqueness checks and fast membership checks

Create a set from a list to remove duplicates:

```python
names = ["api", "ui", "db", "api"]
unique_names = set(names)
print(unique_names)
# One possible output: {'api', 'ui', 'db'}
# Order may vary because sets are unordered.
```

When to use a set:
- unique user IDs
- unique environment names
- duplicate checking

### List comprehension

List comprehension is a shorter way to build a new list from an existing collection.

```python
codes = [200, 404, 500]
failures = [code for code in codes if code >= 400]
print(failures)
```

Read it like this:
- go through each `code` in `codes`
- keep only the ones where `code >= 400`
- build a new list

Normal loop version:

```python
failures = []

for code in codes:
    if code >= 400:
        failures.append(code)
```

### Strings

A string is text data.

Create strings:

```python
name = "Alice"
message = 'Success'
multi_line = """Line one
Line two"""
```

Common string operations:

```python
name = "  Alice  "
print(name.strip())         # remove extra spaces
print(name.lower())         # lowercase
print(name.upper())         # uppercase
print("api" in "api testing")
print(len(name))
# Alice
#   alice  
#   ALICE  
# True
# 9
```

More useful beginner operations:

```python
email = "sumit@example.com"
print(email.split("@"))
print(email.startswith("sumit"))
print(email.endswith(".com"))
print(email.replace("sumit", "alex"))
# ['sumit', 'example.com']
# True
# True
# alex@example.com
```

Iterate over a string:

```python
name = "Sumit"

for ch in name:
    print(ch)
```

Output:

```python
S
u
m
i
t
```

Check lowercase or uppercase:

```python
text1 = "api"
text2 = "API"

print(text1.islower())   # True
print(text1.isupper())   # False
print(text2.islower())   # False
print(text2.isupper())   # True
```

Simple meaning:
- `.islower()` -> checks whether all letter characters are lowercase
- `.isupper()` -> checks whether all letter characters are uppercase

Use f-strings for readable text building:

```python
user_id = 42
url = f"https://api.example.com/users/{user_id}"
```

Strings are immutable, which means methods like `lower()` return a new value.

```python
name = "API"
new_name = name.lower()
print(name)       # API
print(new_name)   # api
```

### Common operations across many Python data types

List, tuple, dictionary, set, and string do not all share the same methods.
But they do share some common operations.

Most common shared operations:

```python
len(data)         # size
value in data     # membership check
for item in data: # loop through data
    print(item)
type(data)        # check the type
print(data)       # display the value
```

What this means for each type:
- `len()` works on list, tuple, dict, set, and string
- `in` works on list, tuple, dict, set, and string
- `for` loop works on list, tuple, dict, set, and string
- `type()` and `print()` work on all of them

Important difference:
- shared operations are not the same as shared methods
- methods depend on the type

Examples of methods that are shared by some types, but not all:
- `.count()` exists for list, tuple, and string
- `.index()` exists for list, tuple, and string
- `.get()` is for dictionary
- `.append()` is for list
- `.add()` is for set
- `.lower()` and `.replace()` are common string methods

Simple rule:
- many Python data types share common operations
- they do not all share the same methods

Indexing rule:
- list, tuple, and string support indexing like `data[0]`
- dictionary uses keys like `data["status"]`
- set does not support indexing

### At-a-glance revision table

#### Common operations across data types

| Operation | List | Tuple | Dictionary | Set | String | Meaning |
| --- | --- | --- | --- | --- | --- | --- |
| `len(data)` | Yes | Yes | Yes | Yes | Yes | number of items |
| `value in data` | Yes | Yes | Yes | Yes | Yes | check whether value exists |
| `for item in data` | Yes | Yes | Yes | Yes | Yes | loop through data |
| `data[0]` | Yes | Yes | No | No | Yes | access by index |
| `data.count(value)` | Yes | Yes | No | No | Yes | count repeated value |
| `data.index(value)` | Yes | Yes | No | No | Yes | find position of value |

Important notes:
- for dictionary, `value in data` checks keys, not values
- set is unordered, so indexing is not allowed
- string behaves like a sequence of characters

#### Commonly used methods by type

| Type | Common methods / patterns | What they do |
| --- | --- | --- |
| List | `append()`, `insert()`, `remove()`, `pop()`, `sort()`, `for item in my_list` | add, insert, remove, return removed item, sort, loop through items |
| Tuple | `count()`, `index()`, `for item in my_tuple` | count value, find value position, loop through items |
| Dictionary | `.get()`, `.keys()`, `.values()`, `.items()`, `.update()`, `.pop()`, `for key in my_dict`, `for value in my_dict.values()`, `for key, value in my_dict.items()` | safe access, keys only, values only, key-value pairs, add/update many items, remove by key, loop through keys, loop through values, loop through key-value pairs |
| Set | `.add()`, `.remove()`, `value in my_set`, `for item in my_set` | add item, remove item, check whether a value exists, loop through items |
| String | `.strip()`, `.lower()`, `.upper()`, `.split()`, `.replace()`, `.startswith()`, `.endswith()`, `.islower()`, `.isupper()`, `for ch in text` | clean text, change case, split text, replace text, check prefix/suffix, check lowercase, check uppercase, iterate over characters |

#### Fast selection rule

| Need | Best type |
| --- | --- |
| ordered values that can change | list |
| ordered values that should stay fixed | tuple |
| key-value data | dictionary |
| unique values only | set |
| text data | string |

## How I use it

I use:
- list for many test cases or ordered results
- tuple for fixed values that should stay together
- dict for response data and payloads
- set to remove duplicates or check uniqueness
- strings for logs, messages, URLs, and comparisons

Simple selection rule:
- need order and change -> list
- need order and fixed values -> tuple
- need key-value access -> dict
- need uniqueness -> set

## Small examples

### Example 1: Failed test names from result data

```python
results = [
    {"name": "login", "status": "passed"},
    {"name": "search", "status": "failed"},
    {"name": "checkout", "status": "failed"},
]

failed = [item["name"] for item in results if item["status"] == "failed"]
print(failed)
```

### Example 2: Safe dictionary access

```python
headers = {"Authorization": "Bearer token"}
print(headers.get("Authorization"))
print(headers.get("Content-Type", "missing"))
```

### Example 3: Tuple for fixed screen size

```python
screen_size = (1920, 1080)
width, height = screen_size
print(width)
print(height)
```

### Example 4: Remove duplicates with set

```python
names = ["api", "ui", "db", "api"]
unique_names = set(names)
print(unique_names)
```

### Example 5: Build a clean message with strings

```python
user = "  Sumit  "
clean_user = user.strip()
status = 200
message = f"User {clean_user} returned status {status}"
print(message)
```

## Quick practice

1. Create a list of 5 test names and print the first, third, and last item.
2. Add one new item to the list, then remove one item.
3. Create a tuple for `("chrome", "windows")` and print both values separately.
4. Create a one-item tuple correctly.
5. Create a dictionary for an API response with `status`, `message`, and `data`, then print `status`.
6. Add a new key called `request_id` to the dictionary.
7. Create a set from `[101, 102, 101, 103]` and print the unique values.
8. Use a list comprehension to create a list of failed status codes from `[200, 201, 404, 500]`.
9. Write a string example that uses `strip()`, `lower()`, `replace()`, and an f-string.
10. Explain in one line when you would choose list, tuple, dict, and set.
11. Create a dictionary and print only keys, only values, and then both key and value.
12. For one list, one tuple, one dictionary, one set, and one string, try `len()` and `in` on each of them.

## Common mistakes

- Using list when dict is better
- Forgetting that list index starts from `0`
- Thinking tuple is created just by parentheses even in one-item case
- Expecting tuple to support list methods like `append()` or `remove()`
- Accessing a missing dict key directly when `.get()` would be safer
- Expecting a dictionary loop to behave like a list index loop
- Forgetting that looping over a dictionary directly gives keys only
- Forgetting that `{}` is an empty dict, not an empty set
- Expecting string methods to change the original string automatically
- Doing too much string concatenation instead of f-strings

## Where used in SDET/AI

- API payloads and responses
- JSON handling
- test result summaries
- duplicate checks
- dataset cleanup
- log parsing
- config handling
