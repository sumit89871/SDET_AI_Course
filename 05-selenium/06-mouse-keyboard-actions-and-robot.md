# Mouse, Keyboard, Actions, and Robot

## What it is

Some UI interactions are more than simple `click()` or `sendKeys()`.

Examples:
- hover over a menu
- right click on an element
- double click
- drag and drop
- press keyboard keys like `ENTER`, `TAB`, or `CONTROL + A`

In Selenium Java, these are usually handled with the `Actions` class.

`Robot` is different.
It is a Java class used for system-level keyboard and mouse actions, not normal browser-DOM actions.

## Why it matters

Many real applications use interactions that do not work well with only:
- normal click
- normal text typing

Examples:
- submenu appears only on hover
- shortcut key triggers action
- drag and drop is required
- OS file dialog needs keyboard control

## How it works

### 1. `Actions` class

`Actions` is a Selenium class used for advanced user interactions.

Simple beginner understanding:
- normal Selenium methods handle basic actions
- `Actions` handles more complex mouse and keyboard behavior

Example setup:

```java
Actions actions = new Actions(driver);
```

This creates an `Actions` object linked to your browser session.

### 2. Mouse actions

Common mouse actions:
- `moveToElement()` -> hover on an element
- `doubleClick()` -> double click
- `contextClick()` -> right click
- `dragAndDrop()` -> drag one element and drop onto another

Example: hover on a menu

```java
Actions actions = new Actions(driver);
actions.moveToElement(driver.findElement(By.id("menu"))).perform();
```

Meaning:
- find the menu element
- move mouse over it
- `perform()` executes the action

Example: double click

```java
Actions actions = new Actions(driver);
actions.doubleClick(driver.findElement(By.id("open-details"))).perform();
```

Meaning:
- find the target element
- perform a double click on it
- `perform()` executes the action

Example: right click

```java
Actions actions = new Actions(driver);
actions.contextClick(driver.findElement(By.id("file-item"))).perform();
```

Meaning:
- find the target element
- perform a right click on it
- `perform()` executes the action

### 3. Keyboard actions

Keyboard actions are also handled with `Actions` in many cases.

Common keyboard actions:
- press `ENTER`
- press `TAB`
- select all using `CONTROL + A`
- copy or paste shortcuts

Example: press Enter

```java
Actions actions = new Actions(driver);
actions.sendKeys(Keys.ENTER).perform();
```

Example: select all text

```java
Actions actions = new Actions(driver);
actions.keyDown(Keys.CONTROL).sendKeys("a").keyUp(Keys.CONTROL).perform();
```

Simple reading rule:
- `keyDown(...)` -> hold key
- `sendKeys(...)` -> press another key or type
- `keyUp(...)` -> release held key
- `perform()` -> execute the action chain

Why `keyUp()` is needed:
- if you use `keyDown()` for keys like `CONTROL`, `SHIFT`, or `ALT`, Selenium treats that key as held
- `keyUp()` tells Selenium to release that key
- this makes the action complete and clearer

Simple beginner rule:
- if you hold a modifier key, usually release it with `keyUp()`
- if you only send one normal key like `ENTER`, you usually do not need `keyDown()` and `keyUp()`

### 4. Why `perform()` is needed

Many `Actions` methods build the action first.

`perform()` tells Selenium:
- now actually execute it

Without `perform()`, the action may not run.

### 5. `Robot` class

`Robot` is a Java class from `java.awt`, not a Selenium class.

It is used for system-level actions such as:
- pressing keyboard keys outside normal Selenium flow
- handling OS-level popups
- interacting with file upload dialog in some cases

Simple beginner understanding:
- `Actions` = browser-level advanced user actions
- `Robot` = system-level keyboard/mouse actions

Example:

```java
Robot robot = new Robot();
robot.keyPress(KeyEvent.VK_ENTER);
robot.keyRelease(KeyEvent.VK_ENTER);
```

### 6. File upload popup case

Sometimes clicking upload opens an OS file chooser window instead of letting Selenium work directly with a normal file input.

Why this matters:
- Selenium mainly controls browser elements
- OS popup is outside the browser DOM
- so Selenium usually cannot handle that popup directly like a normal element

Fallback idea:
- click upload button
- OS file chooser opens
- make sure the OS popup is the active focused window
- use `Robot` to type the local file path
- press `ENTER`

Simple example flow:

```java
Robot robot = new Robot();
StringSelection filePath = new StringSelection("C:\\Users\\Name\\Documents\\resume.pdf");
Toolkit.getDefaultToolkit().getSystemClipboard().setContents(filePath, null);

robot.keyPress(KeyEvent.VK_CONTROL);
robot.keyPress(KeyEvent.VK_V);
robot.keyRelease(KeyEvent.VK_V);
robot.keyRelease(KeyEvent.VK_CONTROL);

robot.keyPress(KeyEvent.VK_ENTER);
robot.keyRelease(KeyEvent.VK_ENTER);
```

Meaning:
- copy file path to clipboard
- paste it into the OS popup
- press `ENTER`

Important terms in this code:
- `clipboard` -> the computer's temporary copy-paste storage
- `StringSelection` -> prepares text in a clipboard-usable form
- `setContents(...)` -> puts that prepared text into the system clipboard

So this line:

```java
Toolkit.getDefaultToolkit().getSystemClipboard().setContents(filePath, null);
```

means:
- get access to the computer clipboard
- copy `filePath` into it
- `null` here means no clipboard owner object is being provided

What is clipboard owner object:
- it is the Java object that Java can treat as the owner of the clipboard content
- in this Selenium file upload case, you usually do not need to manage clipboard ownership
- that is why `null` is commonly used here

After that, `Robot` can paste it using `CTRL + V`.

### 7. How `Robot` interacts with OS popup

Very important difference:
- Selenium identifies browser elements using locators
- `Robot` does not identify OS popup by locator

`Robot` sends keyboard or mouse events to whatever window is currently active and focused.

Simple beginner understanding:
- Selenium finds things
- `Robot` does not find the popup in a smart way
- `Robot` just sends input to the active window

That is why the usual flow is:
1. Selenium clicks upload button
2. OS popup opens
3. popup gets focus
4. `Robot` pastes file path
5. `Robot` presses `ENTER`

### 8. Focus problem in OS popup handling

This is the weakness of `Robot`.

If some other window gets focus:
- `CTRL + V` may go to the wrong place
- `ENTER` may go to the wrong place
- the upload step may fail

That is why OS popup handling is less stable than direct Selenium file upload.

Practical beginner rule:
- first choice = direct `sendKeys(filePath)` on file input
- fallback only if needed = `Robot`
- if using `Robot`, keep the environment stable and avoid focus changes during that step

Beginner rule:
- preferred method = `sendKeys(filePath)` on file input
- fallback method = `Robot` only if OS popup must be handled

### 9. When to prefer `Actions` vs `Robot`

Prefer `Actions` when:
- interaction is inside the browser page
- hover is needed
- keyboard shortcut is needed inside the page
- drag and drop is needed

Use `Robot` only when:
- browser-level Selenium methods are not enough
- OS dialog or system popup needs control

Beginner rule:
- first try normal Selenium
- then try `Actions`
- use `Robot` only as fallback when needed

## How I use it

My practical order is:
- use normal Selenium for simple click/type
- use `Actions` for hover, right click, double click, drag-drop, advanced keyboard
- use `Robot` only when browser-level control is not enough

## Small examples

### Example 1: Hover to open submenu

```java
Actions actions = new Actions(driver);
actions.moveToElement(driver.findElement(By.id("profile-menu"))).perform();
```

### Example 2: Press Enter after typing

```java
driver.findElement(By.id("search-box")).sendKeys("Selenium");
new Actions(driver).sendKeys(Keys.ENTER).perform();
```

### Example 3: Robot Enter key

```java
Robot robot = new Robot();
robot.keyPress(KeyEvent.VK_ENTER);
robot.keyRelease(KeyEvent.VK_ENTER);
```

## Quick practice

1. What is the `Actions` class used for?
2. Why is `moveToElement()` useful?
3. What does `contextClick()` do?
4. Why is `perform()` needed in many `Actions` examples?
5. What is the difference between `Actions` and `Robot`?
6. When should `Robot` be a fallback instead of first choice?

## Common mistakes

- trying to use `Robot` for everything
- forgetting `perform()`
- using advanced actions before basic locator and wait issues are solved
- assuming keyboard actions always mean `Robot`

## Where used in SDET/AI

- hover-based menus
- keyboard shortcut flows
- drag-and-drop UI interactions
- OS-level popup handling when required
