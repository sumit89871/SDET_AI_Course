# Exercises

## Basic understanding

1. Explain the difference between `page`, `locator`, and `expect`.
2. Explain why Playwright with TypeScript is a strong interview choice.
3. Explain one major difference between Playwright and Selenium.
4. Explain what auto-waiting means in simple words.
5. Explain what `storageState` is used for.
6. Explain the difference between Playwright, Playwright Test, browser, and website.
7. Explain why creating a locator is not the same as performing an action.
8. Explain the difference between auto-waiting and web-first assertions.
9. Explain when API setup is better than UI setup.
10. Explain what trace gives you that a normal error message does not.

## Hands-on practice

1. Write a test that opens a page and verifies the page title.
2. Write a test that fills `Email` and `Password` fields and clicks `Login`.
3. Write assertions for:
   - visible heading
   - expected URL
   - expected success text
4. Create a small TypeScript interface for login test data.
5. Create one helper function that accepts `page`, `email`, and `password`.
6. Write a test that uploads a file using `setInputFiles()`.
7. Write a test that handles a popup window.
8. Write a test that verifies text inside an iframe.
9. Write one API request that creates test data and then verify that data in UI.
10. Take a screenshot after a button click and explain why it helps debugging.
11. Convert a repeated login flow into a `LoginPage` class.
12. Add a helper function that creates a unique email with `Date.now()`.
13. Write one test using `getByRole()` and one using `getByLabel()`.
14. Replace one `waitForTimeout()` idea with a web-first assertion.
15. Add a popup test where `waitForEvent('popup')` is registered before the click.

## Interview-style thinking

1. Why is `getByRole()` usually better than a random CSS selector?
2. Why is `expect(...).toHaveText(...)` better than a fixed wait in many cases?
3. When would you use API + UI together in the same test flow?
4. When should you not reuse saved login state?
5. What would you say if an interviewer asks why Playwright tests are often less flaky than older UI automation styles?
6. If a test fails because text is not visible, what would you check first?
7. If a button opens a new tab, why should you not continue using only the old `page`?
8. If a test works locally but fails in CI, what evidence would you collect?
