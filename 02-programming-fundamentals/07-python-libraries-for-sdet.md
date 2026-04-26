# Python Libraries for SDET

## What it is

A practical view of the Python libraries mentioned in the PDF.

## Why it matters

You do not need deep mastery here yet. You need to know what each library is for so later modules feel familiar instead of new.

## How it works

### `requests`

Used to send HTTP requests in Python.

```python
# import requests
# response = requests.get("https://api.example.com/users")
```

Useful ideas:
- send request
- check status code
- read response text or JSON

What you usually do first with it:

```python
# import requests
#
# response = requests.get("https://api.example.com/users")
# print(response.status_code)
# print(response.text)
```

If the response is JSON:

```python
# data = response.json()
# print(data)
```

Common things you will do later:
- send `GET`, `POST`, `PUT`, `DELETE`
- send headers like auth token
- send query parameters
- send JSON body
- check status code and response body

Example shape:

```python
# headers = {"Authorization": "Bearer token"}
# payload = {"name": "Sumit"}
# response = requests.post("https://api.example.com/users", json=payload, headers=headers)
# print(response.status_code)
```

You will use this later for API automation.

### `pytest`

Testing framework used to write and run test cases.

```python
def test_status_code():
    assert 200 == 200
```

Useful ideas:
- test functions
- assertions
- clean test organization

Basic pattern:

```python
def test_addition():
    result = 2 + 3
    assert result == 5
```

Why `pytest` is useful:
- you do not need to write print-based manual checking every time
- `assert` makes pass/fail checking simple
- test files and test functions follow a clean pattern

Another example:

```python
def is_success(code):
    return 200 <= code < 300


def test_is_success():
    assert is_success(200) is True
    assert is_success(404) is False
```

What you will use later:
- test functions
- `assert`
- fixtures
- setup and teardown
- running many tests together

You will use this later to organize tests and assertions cleanly.

### `json`

Built-in module to work with JSON text.

```python
import json

payload = json.loads('{"name": "sumit"}')
print(payload["name"])
```

`loads()` converts JSON text into Python data.
`dumps()` converts Python data into JSON text.

```python
import json

data = {"name": "sumit"}
text = json.dumps(data)
print(text)
```

Useful when API request and response bodies are JSON.

Very common beginner confusion:
- `loads` -> load from JSON string
- `dumps` -> dump Python data into JSON string

Example:

```python
import json

raw_text = '{"status": 200, "message": "ok"}'
data = json.loads(raw_text)
print(type(data))
print(data["message"])
```

Output:

```python
<class 'dict'>
ok
```

```python
import json

data = {"status": 200, "message": "ok"}
text = json.dumps(data)
print(type(text))
print(text)
```

Output:

```python
<class 'str'>
{"status": 200, "message": "ok"}
```

### `re`

Regular expressions for pattern matching in text.

```python
import re

match = re.search(r"\d+", "order_123")
print(match.group())
```

Useful when you want to validate patterns like IDs, emails, dates, or logs.

Simple regex tasks:
- find number
- check format
- replace a pattern

Common beginner operations:

```python
import re

print(re.search(r"\d+", "order_123").group())      # 123
print(re.findall(r"\d+", "a1 b22 c333"))           # ['1', '22', '333']
print(re.sub(r"\d+", "X", "order_123"))            # order_X
```

What they do:
- `search()` -> finds the first match
- `findall()` -> finds all matches
- `sub()` -> replaces matching text

Use regex when:
- pattern matters more than exact full text
- you need to validate formats

Do not use regex when:
- a simple `in`, `startswith()`, `endswith()`, or `split()` is enough

### `pathlib`

Cleaner way to work with file paths.

```python
from pathlib import Path

file_path = Path("data") / "users.json"
print(file_path)
# data\users.json
```

Better than manually joining strings into file paths.

Useful operations:

```python
from pathlib import Path

path = Path("demo.txt")
print(path.exists())
print(path.name)
# False
# demo.txt
```

More useful beginner operations:

```python
from pathlib import Path

path = Path("reports") / "summary.txt"
print(path.parent)      # reports
print(path.name)        # summary.txt
print(path.suffix)      # .txt
```

Why `pathlib` is good:
- cleaner than joining path strings manually
- easier to read
- works better across systems

### pandas

Used for table-like data such as CSV and Excel.

```python
# import pandas as pd
# df = pd.read_csv("users.csv")
```

Useful when you need to analyze CSV files, reports, or datasets.

Think of pandas as:
- rows and columns
- filtering and summarizing data
- easier than manual list processing for bigger tabular files

Simple example:

```python
# import pandas as pd
#
# df = pd.read_csv("users.csv")
# print(df.head())
```

What beginners should know first:
- `DataFrame` means a table-like structure in pandas
- think of it like an Excel sheet or CSV file loaded into Python
- it has rows and columns
- each row is one record
- each column is one field

High-level example:

| name | status | score |
| --- | --- | --- |
| Sumit | passed | 90 |
| Asha | failed | 55 |
| Rahul | passed | 88 |

If this table is loaded into pandas, it becomes a DataFrame.

So in simple words:
- list -> one sequence of values
- dictionary -> key-value data
- DataFrame -> full table with rows and columns

- `DataFrame` is the main pandas table object
- columns are like named fields

Typical uses in SDET:
- compare expected vs actual report data
- read CSV test data
- filter failed rows
- count pass/fail totals

Example of the kind of thing pandas is good at:

```python
# failed = df[df["status"] == "failed"]
# print(failed)
```

Use normal Python when:
- data is very small
- simple list/dict logic is enough

Use pandas when:
- data is tabular
- file is CSV or Excel
- filtering and summary work starts getting repetitive

## How I use it

- `requests` -> API automation
- `pytest` -> test execution and assertions
- `json` -> request and response payloads
- `re` -> pattern validation
- `pathlib` -> file locations
- pandas -> datasets and reports

## Small examples

```python
from pathlib import Path

report_dir = Path("reports")
report_file = report_dir / "summary.txt"
print(report_file)
```

```python
import json

payload = {"name": "Sumit", "role": "tester"}
json_text = json.dumps(payload)
print(json_text)
```

```python
import json

raw_text = '{"status": 200, "message": "ok"}'
data = json.loads(raw_text)
print(data["status"])
```

```python
import re

ticket = "ticket_456"
match = re.search(r"\d+", ticket)
print(match.group())
```

```python
def is_success(code):
    return 200 <= code < 300


def test_is_success():
    assert is_success(201) is True
```

### Fast memory table

| Library | What it is mainly for | Very common first use |
| --- | --- | --- |
| `requests` | API calls | send request and check response |
| `pytest` | test execution | write test function and assert |
| `json` | JSON text conversion | `loads()` and `dumps()` |
| `re` | pattern matching | find IDs, emails, log patterns |
| `pathlib` | file paths | build file paths cleanly |
| pandas | table-like data | read CSV and filter rows |

## Quick practice

1. Write a tiny `pytest` test function that asserts `201 == 201`.
2. Parse a small JSON string and print one field.
3. Use `re.search()` to extract a number from `"ticket_456"`.
4. Use `pathlib` to build a path like `data/users.json`.
5. Explain when you would choose pandas instead of normal Python lists and dictionaries.
6. Explain the difference between `json.loads()` and `json.dumps()`.

## Common mistakes

- Trying to learn every library deeply on day one
- Using regex when simple string checks are enough
- Hardcoding file paths instead of using `pathlib`
- Forgetting that `json.loads()` expects JSON text, not already-parsed Python dict data
- Thinking pandas is needed for every small list problem
- Forgetting that `response.json()` gives Python data, while `json.loads()` parses JSON text

## Where used in SDET/AI

- API tests
- data validation
- prompt and result dataset work
- file-based configs and reports
