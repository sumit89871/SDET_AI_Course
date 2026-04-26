# Python OOP

## What it is

OOP stands for object-oriented programming. It organizes code around objects that hold data and behavior together.

## Why it matters

Most automation frameworks use classes, especially in Page Object Model, API clients, utility wrappers, and test data models.

## How it works

### Class and object

A class is a blueprint. An object is an actual instance created from that blueprint.

```python
class User:
    def __init__(self, username, role):
        self.username = username
        self.role = role

    def describe(self):
        return f"{self.username} is a {self.role}"


user = User("sumit", "tester")
print(user.describe())
```

Read this as:
- `User` is the class
- `user` is the object created from the class
- `user.describe()` calls a method on that object

### Constructor

`__init__` runs when an object is created. It is used to set starting values.

`self` means "this current object".

```python
class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price
```

Read this line by line:
- `__init__` is the constructor method
- Python calls it automatically when you create an object
- `self` refers to the current object being created
- `username` and `role` are input values given while creating the object
- `self.username = username` stores that input inside the object
- `self.role = role` stores the second input inside the object

Example:

```python
class User:
    def __init__(self, username, role):
        self.username = username
        self.role = role


user1 = User("sumit", "tester")
```

What happens here:
1. `User("sumit", "tester")` creates a new object
2. Python automatically calls `__init__(self, username, role)`
3. `self` becomes that new object
4. `"sumit"` goes into `username`
5. `"tester"` goes into `role`
6. the object now stores:
   - `self.username = "sumit"`
   - `self.role = "tester"`

Simple way to think:
- `username` is the incoming value
- `self.username` is the value saved inside the object

That is why later you can write:

```python
print(user1.username)   # sumit
print(user1.role)       # tester
```

### Attributes and methods

Attributes are object data.
Methods are functions inside a class.

```python
class ApiResponse:
    def __init__(self, status_code, message):
        self.status_code = status_code
        self.message = message

    def is_success(self):
        return 200 <= self.status_code < 300
```

In this example:
- `self.status_code` and `self.message` are attributes
- `status_code` and `message` on the right side are incoming values

If you create:

```python
response = ApiResponse(200, "ok")
```

then:
- attribute: `self.status_code`
  value stored in it: `200`
- attribute: `self.message`
  value stored in it: `"ok"`

Simple rule:
- attribute = variable that belongs to the object
- value = actual data stored inside that attribute

### Encapsulation

Keep related data and behavior together in one class.

That means:
- response data stays with response logic
- page data stays with page actions

Why this matters:
- the object keeps its own data and the functions that work on that data in one place
- this makes code easier to read, reuse, and update
- instead of passing the same values to many separate functions, the object already holds that data

Beginner example:

```python
class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            return "Not enough balance"
        self.balance -= amount
        return "Withdrawal successful"

    def show_balance(self):
        return self.balance
```

How to read this:
- `owner` and `balance` are stored inside the object
- `deposit()` changes the same object's balance
- `withdraw()` checks and changes the same object's balance
- `show_balance()` reads the same object's balance

Usage:

```python
account = BankAccount("Sumit", 1000)

print(account.show_balance())
print(account.withdraw(300))
print(account.show_balance())
```

Output:

```python
1000
Withdrawal successful
700
```

What is encapsulated here:
- data: `owner`, `balance`
- behavior: `deposit()`, `withdraw()`, `show_balance()`

All of these stay together inside `BankAccount`.

Without encapsulation, code might look like this:

```python
owner = "Sumit"
balance = 1000

def withdraw(balance, amount):
    if amount > balance:
        return balance, "Not enough balance"
    return balance - amount, "Withdrawal successful"
```

This works for small code, but as the program grows:
- data and logic get separated
- you keep passing values around again and again
- it becomes easier to make mistakes

Encapsulation helps because:
- one object manages its own data
- related logic stays close to the data
- the code becomes more organized

In SDET work, encapsulation looks like:
- a page object storing locators and methods for that page
- an API client storing base URL, headers, and request methods
- a response object storing response data and validation methods

Simple rule:
- if some data and the operations on that data always belong together, a class with encapsulation is a good fit

### Inheritance

One class can reuse another class.

```python
class Person:
    def speak(self):
        return "Hello"


class Tester(Person):
    def run_test(self):
        return "Running test"
```

`Tester` reuses behavior from `Person` and also adds its own behavior.

How this works:
- `Person` is the parent class
- `Tester` is the child class
- `Tester(Person)` means `Tester` inherits from `Person`
- so a `Tester` object can use:
  - methods written inside `Tester`
  - methods inherited from `Person`

Example usage:

```python
tester = Tester()

print(tester.speak())
print(tester.run_test())
```

Output:

```python
Hello
Running test
```

Why `tester.speak()` works:
- `speak()` is not written inside `Tester`
- but `Tester` inherits from `Person`
- so Python also looks in the parent class and finds `speak()`

Why `tester.run_test()` works:
- `run_test()` is written directly inside `Tester`

Simple rule:
- child class gets parent class behavior
- child class can also add its own new behavior

Another example with constructor values:

```python
class Employee:
    def __init__(self, name):
        self.name = name

    def show_name(self):
        return self.name


class Tester(Employee):
    def run_test(self):
        return f"{self.name} is running tests"


tester = Tester("Sumit")
print(tester.show_name())
print(tester.run_test())
```

Output:

```python
Sumit
Sumit is running tests
```

What happened here:
1. `Tester("Sumit")` creates a child object
2. `Tester` inherits from `Employee`
3. so the child object also gets the `name` attribute setup from the parent side
4. `show_name()` comes from `Employee`
5. `run_test()` comes from `Tester`

Why inheritance is useful:
- you write common logic once in the parent class
- child classes reuse it
- child classes can add their own specific behavior

In SDET work, a simple example is:
- `BasePage` has common browser methods
- `LoginPage` and `HomePage` inherit those common methods
- each page class also adds its own page-specific actions

### Types of inheritance in Python

Yes, Python has inheritance types similar to Java.

Most common types:
- single inheritance
- multilevel inheritance
- multiple inheritance
- hierarchical inheritance
- hybrid inheritance

Important Java comparison:
- Python supports multiple inheritance between classes
- Java does not support multiple inheritance of classes
- Java uses interfaces for that kind of need

#### 1. Single inheritance

One child inherits from one parent.

```python
class Person:
    def speak(self):
        return "Hello"


class Tester(Person):
    def run_test(self):
        return "Running test"


tester = Tester()
print(tester.speak())
print(tester.run_test())
```

Output:

```python
Hello
Running test
```

#### 2. Multilevel inheritance

A child inherits from a parent, and another child inherits from that child.

```python
class Person:
    def speak(self):
        return "Hello"


class Employee(Person):
    def work(self):
        return "Working"


class Tester(Employee):
    def run_test(self):
        return "Running test"


tester = Tester()
print(tester.speak())
print(tester.work())
print(tester.run_test())
```

Output:

```python
Hello
Working
Running test
```

Here `Tester` gets methods from both `Employee` and `Person` through the inheritance chain.

#### 3. Multiple inheritance

One child inherits from more than one parent.

```python
class Logger:
    def log(self):
        return "Logging"


class Screenshot:
    def take_screenshot(self):
        return "Screenshot taken"


class TestTool(Logger, Screenshot):
    pass


tool = TestTool()
print(tool.log())
print(tool.take_screenshot())
```

Output:

```python
Logging
Screenshot taken
```

This is allowed in Python.

#### 4. Hierarchical inheritance

Multiple child classes inherit from the same parent.

```python
class BasePage:
    def open(self):
        return "Page opened"


class LoginPage(BasePage):
    def login(self):
        return "Login action"


class HomePage(BasePage):
    def search(self):
        return "Search action"


login_page = LoginPage()
home_page = HomePage()

print(login_page.open())
print(login_page.login())
print(home_page.open())
print(home_page.search())
```

Output:

```python
Page opened
Login action
Page opened
Search action
```

#### 5. Hybrid inheritance

Hybrid inheritance means a combination of more than one inheritance type.

For a beginner, just remember:
- it is a mix of patterns such as multilevel plus multiple inheritance
- you do not need to memorize deep diagrams yet
- interviewers usually care more that you understand the idea

Simple rule:
- single -> one parent
- multilevel -> chain of inheritance
- multiple -> more than one parent
- hierarchical -> many children from one parent
- hybrid -> combination of inheritance types

### Tricky points about inheritance

- child objects can use parent methods
- parent objects cannot use child-only methods
- if child and parent both define the same method, the child version runs
- `super()` is used when the child wants to call parent behavior explicitly
- multiple inheritance exists in Python, but use it carefully to avoid confusion

### `super()` keyword

`super()` is used inside a child class to call parent class methods or parent constructor logic.

Why it is useful:
- the child can reuse parent code instead of rewriting it
- this keeps the code shorter and cleaner
- it is commonly used with `__init__`

Example with constructor:

```python
class Employee:
    def __init__(self, name):
        self.name = name


class Tester(Employee):
    def __init__(self, name, tool):
        super().__init__(name)
        self.tool = tool


tester = Tester("Sumit", "Selenium")
print(tester.name)
print(tester.tool)
```

Output:

```python
Sumit
Selenium
```

What happened here:
1. `Tester("Sumit", "Selenium")` creates a child object
2. inside `Tester.__init__`, `super().__init__(name)` calls the parent constructor
3. the parent constructor sets `self.name`
4. then the child constructor sets `self.tool`

So `super()` helps the child reuse the parent's setup code.

Example with normal method:

```python
class Person:
    def speak(self):
        return "Hello"


class Tester(Person):
    def speak(self):
        parent_message = super().speak()
        return parent_message + ", I am testing"


tester = Tester()
print(tester.speak())
```

Output:

```python
Hello, I am testing
```

Here:
- `super().speak()` calls the parent version of `speak()`
- then the child adds extra behavior

Simple rule:
- use `super()` when the child wants to reuse parent code
- most common use is inside `__init__`

### Polymorphism

Different objects can respond to the same method name in their own way.

```python
class ApiChecker:
    def run(self):
        return "API test"


class UiChecker:
    def run(self):
        return "UI test"
```

Different objects respond to the same method name `run()` in their own way.

This matters because one framework can call a common method and let each class handle the details.

How this works:
- both classes have a method with the same name: `run()`
- but each class gives its own implementation
- so the same method call can produce different behavior depending on the object

Example usage:

```python
api_checker = ApiChecker()
ui_checker = UiChecker()

print(api_checker.run())
print(ui_checker.run())
```

Output:

```python
API test
UI test
```

This is the main idea of polymorphism:
- same method name
- different objects
- different behavior

Another example with a loop:

```python
class ApiChecker:
    def run(self):
        return "Running API checks"


class UiChecker:
    def run(self):
        return "Running UI checks"


class DbChecker:
    def run(self):
        return "Running DB checks"


checkers = [ApiChecker(), UiChecker(), DbChecker()]

for checker in checkers:
    print(checker.run())
```

Output:

```python
Running API checks
Running UI checks
Running DB checks
```

Why this is useful:
- the loop code stays the same
- only the object changes
- each object knows how to handle its own `run()` method

In SDET work, this is useful when:
- different page objects have their own `open()` logic
- different validators have their own `validate()` logic
- different reporters have their own `generate()` logic

Simple rule:
- polymorphism lets one common method name work differently for different objects

### Compile-time vs run-time polymorphism in Python

In Java, people often talk about:
- compile-time polymorphism
- run-time polymorphism

In Python, this is usually understood more simply:
- Python mainly uses run-time polymorphism

Why:
- Python is dynamically typed
- method resolution happens while the program is running
- Python does not use compile-time method overloading in the same way Java does

#### Run-time polymorphism in Python

This definitely exists.
It usually happens through method overriding.

Example:

```python
class Animal:
    def speak(self):
        return "Animal sound"


class Dog(Animal):
    def speak(self):
        return "Bark"


class Cat(Animal):
    def speak(self):
        return "Meow"


animals = [Dog(), Cat()]

for animal in animals:
    print(animal.speak())
```

Output:

```python
Bark
Meow
```

Here the method call is decided at run time based on the actual object.

#### Compile-time polymorphism in Python

Python does not support real method overloading by writing many methods with the same name in one class.

If you do this in Python:

```python
class Demo:
    def add(self, a, b):
        return a + b

    def add(self, a, b, c):
        return a + b + c
```

only the last `add()` survives.

So beginner-friendly answer:
- run-time polymorphism exists in Python
- real method overloading does not happen this way in Python
- Python usually handles flexible arguments using default values, `*args`, or keyword arguments instead of overloading

Example:

```python
def add(*numbers):
    return sum(numbers)


print(add(2, 3))
print(add(2, 3, 4))
```

Output:

```python
5
9
```

This gives flexibility similar to overloading, but it is not compile-time polymorphism in the Java sense.

### Does method overloading happen in Python?

Not by defining multiple methods with the same name inside the same class.

Example:

```python
class Demo:
    def add(self, a, b):
        return a + b

    def add(self, a, b, c):
        return a + b + c
```

Here the second `add()` replaces the first one.
So Python does not keep both versions.

Correct Python-style approach:

```python
class Demo:
    def add(self, a, b, c=0):
        return a + b + c


d = Demo()
print(d.add(2, 3))
print(d.add(2, 3, 4))
```

Output:

```python
5
9
```

Another flexible approach:

```python
class Demo:
    def add(self, *numbers):
        return sum(numbers)


d = Demo()
print(d.add(2, 3))
print(d.add(2, 3, 4, 5))
```

Output:

```python
5
14
```

Simple rule:
- same method name written again -> old one gets replaced
- use default values or `*args` when you want flexible input count

## How I use it

I use classes for:
- page objects
- API clients
- config objects
- reusable service wrappers
- simple data models for request or response handling

Simple rule:
- use a function for small independent logic
- use a class when data and behavior should stay together

## Small examples

```python
class ResponseValidator:
    def __init__(self, expected_status):
        self.expected_status = expected_status

    def is_valid(self, actual_status):
        return actual_status == self.expected_status
```

```python
class LoginPage:
    def __init__(self, url):
        self.url = url

    def open(self):
        return f"Opening {self.url}"


page = LoginPage("https://example.com/login")
print(page.open())
```

```python
class BaseChecker:
    def run(self):
        return "Base run"


class ApiChecker(BaseChecker):
    def run(self):
        return "API run"


class UiChecker(BaseChecker):
    def run(self):
        return "UI run"


checkers = [ApiChecker(), UiChecker()]
for checker in checkers:
    print(checker.run())
```

## Quick practice

1. Create a class `TestCase` with `name` and `status`.
2. Add a method `is_failed()` that returns `True` when status is `"failed"`.
3. Create a parent class `BaseValidator` and a child class `ApiValidator`.
4. Explain class, object, constructor, inheritance, and polymorphism in one line each.
5. Decide whether a simple status-check helper should be a function or a class, and explain why.

## Common mistakes

- Creating classes when a simple function is enough
- Forgetting `self`
- Making classes too large
- Not understanding the difference between class and object
- Using inheritance when composition or simple functions would be easier

## Where used in SDET/AI

- framework design
- reusable automation components
- model or prompt evaluation wrappers
- page objects and service clients
