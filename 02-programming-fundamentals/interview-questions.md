# Interview Questions

## Common questions

1. What are the main Python data types you use in test automation?  
Expected thinking: `str`, `int`, `float`, `bool`, `None`, plus collections.

2. What is the difference between a list and a dictionary?  
Expected thinking: ordered collection by position vs key-value access.

3. What is the difference between `for` and `while` loops?  
Expected thinking: fixed collection iteration vs condition-based repetition.

4. Why are functions important in automation code?  
Expected thinking: reuse, readability, maintainability.

5. What is the difference between `print` and `return`?  
Expected thinking: display output vs send value back to caller.

6. What is exception handling?  
Expected thinking: managing runtime failures without uncontrolled crash.

7. What is OOP and why is it used in frameworks?  
Expected thinking: grouping data and behavior, reusable design, page objects and clients.

8. What is the difference between a class and an object?  
Expected thinking: blueprint vs actual instance.

9. Does Python support multiple inheritance? How is that different from Java?  
Expected thinking: Python supports multiple inheritance of classes; Java does not, and uses interfaces instead.

10. If a child class inherits from a parent, can the parent object call child-only methods?  
Expected thinking: no; only the child object gets access to parent methods, not the reverse.

11. If both parent and child define the same method name, which one runs?  
Expected thinking: the child method runs because it overrides the parent version.

12. What is `super()` used for in inheritance?  
Expected thinking: to call parent class constructor or parent methods from the child class.

13. Does method overloading happen in Python?  
Expected thinking: not by defining multiple methods with the same name; Python usually uses default arguments, `*args`, or keyword arguments for flexibility.

## Scenario-based questions

14. You receive a JSON response with nested fields. Which Python structure will you use most and why?  
Expected thinking: dictionary because JSON objects map well to key-value access.

15. You need to retry an API call until success or until 3 attempts. Which loop fits best and why?  
Expected thinking: `while` because attempts depend on a condition.

16. A script crashes because a key is missing in a response. How do you prevent that?  
Expected thinking: `get()`, validation, `try/except`, safer parsing.

17. Why does Java still appear in SDET interviews?  
Expected thinking: legacy frameworks, ecosystem maturity, existing enterprise stacks.

18. An interviewer asks you to find duplicates in a list quickly. What basic approach would you try?  
Expected thinking: set or dictionary-based frequency counting.

19. Why should you care about time complexity in SDET roles?  
Expected thinking: interview expectation plus practical scaling for datasets, logs, and validation scripts.
