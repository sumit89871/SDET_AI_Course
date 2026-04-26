# Handling Common UI Elements

## What it is

Selenium does more than click one button. Real web apps contain many UI pieces such as:
- text inputs
- buttons
- checkboxes
- radio buttons
- dropdowns
- alerts
- multiple windows or tabs
- frames or iframes

## Why it matters

A beginner often understands simple input typing but gets confused when:
- a dropdown does not behave like a text box
- an alert blocks the page
- an element is inside an iframe
- a link opens a new tab

## How it works

### 1. Text boxes

Text boxes are used to enter or update text such as email, password, search, or name.

```java
WebElement emailInput = driver.findElement(By.id("email"));
emailInput.clear();
emailInput.sendKeys("user@test.com");
```

- `clear()` removes existing text
- `sendKeys()` types into the element
- common use: fill forms, update fields, search input

### 2. Buttons

A button is a clickable UI element that usually triggers some action.

Common button actions:
- submit a form
- open a popup
- save data
- move to the next page
- delete or update something

In Selenium, buttons are usually handled with `click()`.

```java
driver.findElement(By.id("login-button")).click();
```

What this means:
- Selenium finds the button
- Selenium performs a click action on it
- after that, the page may change, show a message, open a popup, or navigate somewhere else

After clicking, you usually verify the result.
Example: success message, URL change, popup, or next page.

Before clicking, check:
- is the button visible
- is the button enabled
- is the button clickable right now

Safer button click:

```java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement loginButton = wait.until(
    ExpectedConditions.elementToBeClickable(By.id("login-button"))
);
loginButton.click();
```

This is usually stronger than trying to click immediately.

### 3. Checkboxes

Checkboxes are used when an option can be selected or unselected.

```java
WebElement newsletterCheckbox = driver.findElement(By.id("newsletter"));

if (!newsletterCheckbox.isSelected()) {
    newsletterCheckbox.click();
}
```

Use `isSelected()` so you do not click blindly.
Common use: terms accepted, newsletter, filters, permissions.

### 4. Radio buttons

Radio buttons also use `click()` and `isSelected()`, but usually only one option can be selected in a group.

Common use: gender, payment type, shipping mode, yes/no choice.

Important difference from checkbox:
- checkbox = many options can be selected
- radio button = usually only one option in the group can be selected

### 5. Dropdowns

For traditional HTML `select` dropdowns, Selenium provides `Select`.

```java
Select countryDropdown = new Select(driver.findElement(By.id("country")));
countryDropdown.selectByVisibleText("India");
```

Common dropdown methods:
- `selectByVisibleText()` -> selects the option by the text the user sees in the dropdown
- `selectByValue()` -> selects the option using the HTML `value` attribute
- `selectByIndex()` -> selects the option by its position number in the dropdown

Common use: country, role, category, status.

Remember:
- this works for normal HTML `select` dropdowns
- custom dropdowns may behave like normal div elements and need a different approach

Small examples:

```java
countryDropdown.selectByVisibleText("India");
```

This selects the option whose visible text is `India`.

```java
countryDropdown.selectByValue("india");
```

This selects the option whose HTML value is `india`.

```java
countryDropdown.selectByIndex(1);
```

This selects the option at position `1`.
Usually index starts from `0`, so use this carefully.

### 6. Alerts

Alerts are browser popups that block normal page interaction until you handle them.

```java
Alert alert = driver.switchTo().alert();
System.out.println(alert.getText());
alert.accept();
```

How to read this:
- `driver.switchTo()` -> move Selenium to another browser context
- `.alert()` -> that new context is the alert popup
- `Alert alert = ...` -> store that alert in a variable so you can work with it

Common alert actions:
- `accept()` -> OK
- `dismiss()` -> Cancel
- `sendKeys()` -> type into prompt alerts

Common use: delete confirmation, warning popup, browser prompt.

### 7. Windows and tabs

Sometimes clicking a link or button opens a new tab or window.

Why this matters:
- Selenium continues working in the current window unless you switch
- so if the application opens a new tab, Selenium will still stay in the old tab
- then the next locator may fail because Selenium is looking in the wrong place

Important terms:
- `getWindowHandle()` -> gives the ID of the current window
- `getWindowHandles()` -> gives the IDs of all open windows/tabs in the current browser session

Simple beginner understanding:
- `window handle` = unique ID for one browser window/tab
- Selenium uses this ID to know which window it should work in

Why both are needed:
- first store the current window ID
- then get all window IDs
- then switch to the new one

```java
String mainWindow = driver.getWindowHandle();
Set<String> allWindows = driver.getWindowHandles();

for (String handle : allWindows) {
    if (!handle.equals(mainWindow)) {
        driver.switchTo().window(handle);
        break;
    }
}
```

You must switch to the new window before working inside it.
Otherwise Selenium still stays in the old window context.

How to read this:
- `driver.switchTo()` -> move Selenium to another browser context
- `.window(handle)` -> that new context is the window whose handle you passed

What this code is doing:
- `mainWindow` stores the current window ID
- `allWindows` stores all open window IDs
- loop checks each window ID
- when the ID is not the old one, Selenium switches to the new window

Beginner memory trick:
- singular `getWindowHandle()` = one current window
- plural `getWindowHandles()` = all current windows

Common use:
- login opens new tab
- payment page opens new window
- help link opens another tab
- report opens in a separate browser tab

### 8. Frames and iframes

An `iframe` is a small webpage or page section loaded inside another webpage.

Simple beginner understanding:
- main page is one page
- iframe is another page inside that page

That is why Selenium treats it like a different context.

If an element is inside a frame, Selenium must switch into that frame first.

```java
driver.switchTo().frame("payment-frame");
driver.findElement(By.id("card-number")).sendKeys("4111111111111111");
driver.switchTo().defaultContent();
```

Without frame switching, Selenium looks only in the main page context.
After finishing work inside the frame, switch back using `defaultContent()`.

How to read this:
- `driver.switchTo()` -> move Selenium to another browser context
- `.frame("payment-frame")` -> that new context is the frame
- `defaultContent()` -> go back to the main page context

### 9. File upload

File upload means sending a file from your local machine to the web application.

Common use:
- profile picture upload
- resume upload
- invoice or document upload
- import file upload

Best beginner approach:
- locate the HTML file input element
- use `sendKeys()` with the full local file path

Example:

```java
driver.findElement(By.id("file-upload")).sendKeys("C:\\Users\\Name\\Documents\\resume.pdf");
```

Meaning:
- find the file input element
- pass the full local file path
- browser uploads that file through the input

Why this is preferred:
- simple
- stable
- works directly with Selenium
- no OS-level popup handling is needed if the file input is accessible

Important:
- this works when the page has a normal HTML input like `input type="file"`
- if the application opens an OS file chooser and the input is not directly usable, then tools like `Robot` may be used as fallback

If an OS popup opens:
- Selenium cannot directly control normal OS file chooser windows
- Selenium mainly controls the browser DOM, not operating system popups
- in that case, browser-level upload may not be enough

Practical approach:
- first try direct `sendKeys(filePath)` on the file input
- if that is not possible and only OS popup appears, then `Robot` may be used as fallback to type the file path and press `ENTER`
- this fallback is less stable because `Robot` depends on the OS popup being the active focused window

## How I use it

I first ask what kind of UI element I am handling. Then I use the correct Selenium method instead of treating everything like a normal text box.

## Small examples

### Example 1: Click only if checkbox is not selected

```java
WebElement termsCheckbox = driver.findElement(By.id("terms"));
if (!termsCheckbox.isSelected()) {
    termsCheckbox.click();
}
```

### Example 2: Select a dropdown option

```java
new Select(driver.findElement(By.id("role"))).selectByValue("tester");
```

### Example 3: Accept an alert

```java
driver.findElement(By.id("delete-button")).click();
driver.switchTo().alert().accept();
```

## Quick practice

1. Why is `clear()` useful before `sendKeys()`?
2. Why should checkboxes often be checked with `isSelected()` first?
3. What is `Select` used for?
4. Why does Selenium need `switchTo().window()`?
5. Why does Selenium need `switchTo().frame()`?
6. What should you do after working inside an iframe?

## Common mistakes

- Treating a dropdown like a normal input
- Forgetting to switch to the alert, frame, or new tab
- Clicking a checkbox without checking its current state
- Staying inside a frame and then failing to find main page elements

## Where used in SDET/AI

- end-to-end UI flows
- payment or embedded widget handling
- multi-step form automation
- interview questions on practical Selenium usage
