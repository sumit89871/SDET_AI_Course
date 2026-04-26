# Cheatsheet

## Selenium basics

- Selenium = browser automation library
- WebDriver = standard way Selenium sends browser commands
- `WebDriver driver = new ChromeDriver();` -> starts Chrome session
- `driver.get(url)` -> opens page
- `driver.getTitle()` -> reads page title
- `driver.getCurrentUrl()` -> reads page URL
- `driver.quit()` -> closes full session

## Locators

- `By.id()` -> best when unique and stable
- `By.name()` -> useful for form fields
- `By.className()` -> use carefully, often not unique
- `By.tagName()` -> broad match
- `By.linkText()` -> full visible link text
- `By.cssSelector()` -> powerful and commonly preferred
- `By.xpath()` -> flexible when CSS is not enough
- `findElement()` -> first match or exception
- `findElements()` -> list of matches

## Element actions

- `sendKeys()` -> type text
- `clear()` -> remove existing text
- `click()` -> click element
- `getText()` -> visible text
- `getAttribute("value")` -> read attribute value
- `isDisplayed()` -> visible check
- `isEnabled()` -> enabled check
- `isSelected()` -> checkbox/radio state

## Waits

- implicit wait -> general element polling
- explicit wait -> wait for specific condition
- common explicit waits:
  - presence
  - visibility
  - clickable
  - text change
  - alert present
- prefer meaningful wait over fixed `sleep()`

## Common UI handling

- dropdown -> `Select(...)`
- alert -> `driver.switchTo().alert()`
- new tab/window -> `driver.switchTo().window(handle)`
- iframe -> `driver.switchTo().frame(...)`
- main page again -> `driver.switchTo().defaultContent()`

## Stability reminders

- use stable locators
- wait for page readiness
- avoid test order dependency
- use clean test data
- confirm actual result, not only action
