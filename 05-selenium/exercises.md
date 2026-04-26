# Exercises

## Basic understanding

1. Explain Selenium, WebDriver, and browser driver in simple words.
2. Explain the difference between `findElement()` and `findElements()`.
3. Explain the difference between implicit wait and explicit wait.
4. Explain the difference between `close()` and `quit()`.
5. Explain why flaky tests are dangerous for a team.

## Hands-on practice

1. Open the local practice page from `implementation/demo-page.html` using Selenium.
2. Find the email input by `id` and type a sample email.
3. Find the password field using CSS selector and type a sample password.
4. Click the login button and print the result message text.
5. Wait until the status message changes from `Idle` to `Login successful`.
6. Select a country from the dropdown using `Select`.
7. Tick the newsletter checkbox only if it is not already selected.
8. Click the alert button and accept the alert.
9. Switch into the iframe and type a note into the frame input.
10. Print the page title and current URL.
11. Write one small `Actions` example for hover or double click.
12. Write one short explanation of when `Robot` might be needed.
13. Write one file upload example using `sendKeys()` and a local file path.

## Interview-style thinking

1. Why is a stable `id` usually a better locator than a long absolute XPath?
2. Why is explicit wait usually stronger than fixed `sleep()`?
3. Why can a test fail even when the locator is technically correct?
4. What would you check first if a test works locally but fails in CI?
5. What would you inspect if Selenium cannot find an element inside an iframe?
6. What would you inspect if a click opens a new tab and the next step fails?
7. When would you prefer `Actions` over a normal `click()` or `sendKeys()`?
8. Why should `Robot` usually be treated as fallback, not first choice?
9. Why is direct `sendKeys(filePath)` usually preferred over OS-level file dialog handling?
