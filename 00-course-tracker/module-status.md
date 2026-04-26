# Module Status

| Module | PDF mapping | Notes | Exercises | Implementation | Confidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 01-foundation-and-computer-basics | 0-1 | Done | Done | Done | 0/5 | Ready |
| 02-programming-fundamentals | 2 | Done | Done | Done | 0/5 | Ready |
| 03-web-fundamentals | 3 | Done | Done | Done | 0/5 | Ready |
| 04-testing-fundamentals | 4 | Done | Done | Done | 0/5 | Ready |
| 05-selenium | 5 | Done | Done | Done | 0/5 | Ready |
| 06-playwright | 5 | Done | Done | Done | 0/5 | Ready |
| 07-api-testing | 6 | Not started | Not started | Not started | 0/5 | Planned |
| 08-database-sql-data-validation | 7 | Not started | Not started | Not started | 0/5 | Planned |
| 09-git-linux-ci-cd | 8 | Not started | Not started | Not started | 0/5 | Planned |
| 10-framework-architecture | 9 | Not started | Not started | Not started | 0/5 | Planned |
| 11-ai-foundations | 10-11 | Not started | Not started | Not started | 0/5 | Planned |
| 12-llm-testing | 12-15 | Not started | Not started | Not started | 0/5 | Planned |
| 13-cloud-reliability-security | 16-17 | Not started | Not started | Not started | 0/5 | Planned |
| 14-interview-prep | 18 | Not started | Not started | Not started | 0/5 | Planned |
| 15-projects-and-learning-loop | 19-20 | Not started | Not started | Not started | 0/5 | Planned |

## Latest content updates

- 2026-04-19: `03-web-fundamentals` CSS selectors note refined with Selenium and Playwright locator examples for beginner connection between web basics and automation usage.
- 2026-04-19: `03-web-fundamentals` JavaScript/DOM note refined with an explicit beginner explanation of `document.querySelector()` including what it is, why it is needed, what it returns, and how it relates to automation locators.
- 2026-04-21: `03-web-fundamentals` browser DevTools note refined with a beginner-friendly `Sources` tab explanation and cheatsheet coverage for JavaScript file inspection and breakpoint-based debugging.
- 2026-04-21: `02-programming-fundamentals` now includes a dedicated `java-vs-python-cheatsheet.md` for ongoing side-by-side coding syntax additions during LeetCode practice.
- 2026-04-21: `05-selenium` implemented with beginner-friendly notes on WebDriver flow, setup, locators, waits, common UI handling, flakiness reduction, plus a local practice page and Python Selenium demo.
- 2026-04-21: `05-selenium` now includes a dedicated scratch-to-project setup guide covering Python environment setup, virtual environment, dependency install, project structure, first script, and basic `pytest` usage.
- 2026-04-21: `05-selenium` basics note expanded with a deeper beginner-focused `What it is` section covering what Selenium is, what it is not, what WebDriver does, what parts are involved, and how to mentally picture browser automation flow.
- 2026-04-21: `05-selenium` was reoriented to a Java-first learning path with Java examples across the core notes, a Java Maven + TestNG project setup guide, and a runnable Java practice implementation verified with `mvn test`.
- 2026-04-21: `05-selenium` setup guide was further upgraded to a Gradle-based enterprise-style framework setup with build tool explanation, `src/main/java` and `src/test` separation, feature files in `resources`, step definitions, hooks, page objects, driver factory, and runner file flow from scratch.
- 2026-04-22: `05-selenium` locator note refined so each common locator type now includes a crisp beginner explanation of what `By.id()`, `By.name()`, `By.className()`, `By.tagName()`, `By.linkText()`, `By.partialLinkText()`, `By.cssSelector()`, and `By.xpath()` actually match.
- 2026-04-22: `05-selenium` waits note refined with a clearer beginner explanation of hard wait vs implicit vs explicit wait, a direct implicit-vs-explicit comparison, a practical disabled-button example, and a short introduction to fluent wait.
- 2026-04-22: `05-selenium` waits note now also includes a quick comparison table covering hard wait, implicit wait, explicit wait, and fluent wait with what each waits for, when to use it, and its main weakness.
- 2026-04-22: `05-selenium` waits note now includes a short beginner-friendly fluent wait code example with timeout, polling interval, ignored exception, and plain-English explanation.
- 2026-04-22: `05-selenium` waits note now explicitly explains that `ExpectedConditions` is a Selenium class used mainly with explicit wait, also usable with fluent wait, and not used with implicit wait.
- 2026-04-22: `05-selenium` waits note now explains the purpose and practical use of each common `ExpectedConditions` example: presence, visibility, clickability, text presence, and alert presence.
- 2026-04-22: `05-selenium` waits note now clarifies the difference between DOM presence and UI visibility with tighter wording and a small hidden-element HTML example.
- 2026-04-22: `05-selenium` common UI elements note now expands the button section with beginner-friendly explanation of what buttons do, what happens after click, what to verify after clicking, and common reasons button clicks fail.
- 2026-04-22: `05-selenium` common UI elements note was then balanced across all UI element sections with crisp practical explanation for text boxes, buttons, checkboxes, radio buttons, dropdowns, alerts, windows/tabs, and frames/iframes.
- 2026-04-22: `05-selenium` dropdown section now explains `selectByVisibleText()`, `selectByValue()`, and `selectByIndex()` with small beginner-friendly examples.
- 2026-04-22: `05-selenium` now includes a beginner rule for reading chained Selenium syntax like `driver.findElement(...).sendKeys(...)` and `driver.switchTo().alert()`, with that rule applied in alerts, windows, and frames sections.
- 2026-04-22: `05-selenium` windows/tabs section now explains `getWindowHandle()` vs `getWindowHandles()` with what each returns, why both are needed, how to read the code, and a simple singular-vs-plural memory trick.
- 2026-04-22: `05-selenium` windows/tabs section now also explains why switching is needed at all: Selenium otherwise stays in the old tab/window and searches in the wrong context.
- 2026-04-22: `05-selenium` common UI elements note formatting was improved with numbered UI element sections and clearer visual separation so the note is easier to scan and revise.
- 2026-04-22: `05-selenium` frames/iframes section now includes a crisp beginner explanation that an iframe is another page loaded inside the main page, which is why Selenium must switch context.
- 2026-04-22: `05-selenium` now includes a dedicated topic note for `Actions`, mouse, keyboard, and `Robot`, and the module order, exercises, interview questions, and overview were updated to reflect that addition.
- 2026-04-22: `05-selenium` mouse actions note now includes plain-English meaning lines for the double-click and right-click examples, consistent with the hover example.
- 2026-04-22: `05-selenium` keyboard actions section now clearly explains why `keyUp()` is needed after `keyDown()` for modifier keys and when it is not needed for simple keys like `ENTER`.
- 2026-04-22: `05-selenium` common UI elements note now includes a file-upload section explaining direct upload through file input with `sendKeys(filePath)` and why it is preferred before OS-level fallback handling.
- 2026-04-22: `05-selenium` file-upload coverage now also explains the OS popup case and shows `Robot` as a fallback for typing the path and pressing `ENTER` when Selenium cannot directly control the chooser.
- 2026-04-22: `05-selenium` OS popup upload notes now explain clipboard, `StringSelection`, `setContents(...)`, how `Robot` depends on active focus instead of locators, and why focus issues make popup handling less reliable than direct file input upload.
- 2026-04-22: `05-selenium` clipboard explanation now also clarifies that `null` in `setContents(filePath, null)` means no clipboard owner object is being provided.
- 2026-04-22: `05-selenium` clipboard explanation now also includes a short note on what a clipboard owner object is and why beginners usually do not need to manage it in Selenium upload flows.
- 2026-04-22: `05-selenium` flaky test note now adds short purpose lines for each subsection so beginners can understand what each part of the note is doing: causes, good practices, debugging flow, useful methods, structure practices, and examples.
- 2026-04-22: `05-selenium` flaky debugging methods section now explains what each common debug line prints: page title, URL, visible element text, and element `value` attribute.
- 2026-04-22: `05-selenium` flaky test note now also includes a quick practical checklist to review locator, wait, context, data, browser state, environment, and verification before blaming Selenium.
- 2026-04-22: `04-testing-fundamentals` now includes a short beginner explanation of BDD style, and `05-selenium` setup note now explains BDD, Cucumber, Gherkin, feature files, step definitions, and runner files before using them in the framework example.
- 2026-04-22: `05-selenium` setup note now also explains `TestNG` and `JUnit` in beginner-friendly terms and was reformatted with clearer concept grouping and step labels for easier reading.
- 2026-04-22: `05-selenium` setup note now explains Gradle Wrapper clearly, makes it the preferred approach for course projects, and updates prerequisites and run steps to use wrapper instead of assuming global Gradle.
- 2026-04-22: `05-selenium` setup note Step 2 now also explains what Gradle `group` and `version` mean, including the beginner meaning of `SNAPSHOT`.
- 2026-04-22: `05-selenium` setup note Step 3 now also explains how to get Gradle Wrapper from scratch, when `gradle wrapper` is used, what files it creates, and how the wrapper decides the Gradle version.
- 2026-04-22: `05-selenium` setup note Step 3 now also explains what `.\gradlew.bat test` means, what each part of the command does, and why wrapper-based execution is preferred over plain `gradle test` at the first point where wrapper is introduced.
- 2026-04-22: `05-selenium` setup note Step 5 now also explains what a config file is, the difference between code and configuration values, and why keeping environment values in `config.properties` makes framework code cleaner.
- 2026-04-22: `05-selenium` setup note now replaces placeholder `example.com` code with a real login flow on `the-internet.herokuapp.com` and adds short real practice targets for login, dropdown, checkboxes, file upload, and window handling.
- 2026-04-22: `05-selenium` setup note page object section now explains what `By usernameInput = By.id("username");` means, what the `By` class does, and how `By`, `findElement(...)`, and action methods relate.
- 2026-04-22: `05-selenium` setup note page object section now also defines what a page object is in beginner terms and clarifies that tests say what to do while page objects contain page-level implementation details.
- 2026-04-22: `05-selenium` page object note now expands the “what to do vs how to do it” memory rule with a clearer flow-vs-Selenium-details explanation and a tiny login example.
- 2026-04-22: `05-selenium` step definitions section now explicitly explains that annotations like `@Given("user is on the login page")` are the matching bridge between Gherkin lines and Java methods.
- 2026-04-22: `05-selenium` step definitions section now also explains Cucumber placeholders like `{string}`, common parameter types, and the syntax for passing multiple values into one step definition method.
- 2026-04-22: `05-selenium` runner section now clarifies why Cucumber runs with TestNG in this setup and explicitly states that TestNG does not convert Gherkin into Java.
- 2026-04-22: `05-selenium` setup note now reflects the real Gradle+Cucumber execution fix by using `TestRunnerTest`, explicitly including that runner in `build.gradle`, switching run examples to `clean test`, and adding a common setup problem note for `BUILD SUCCESSFUL` with `0 tests` and no browser launch.
- 2026-04-23: `05-selenium` runner example now includes `tags = "@login"` and HTML/JSON report plugins, with a beginner explanation of tag-based filtering and what each plugin output is used for.
- 2026-04-23: `06-playwright` implemented as a TypeScript-first module with dedicated beginner notes for Playwright basics, TypeScript for Playwright, setup, locators, assertions, waits, API + UI usage, framework structure, debugging tools, plus a local TypeScript demo project.
- 2026-04-23: `06-playwright` upgraded after comparison with `05-selenium` depth; expanded basics, setup, locators/assertions, waits/UI handling, API/auth reuse, framework structure, debugging, exercises, cheatsheet, and interview questions with more beginner mental models and line-by-line explanations.
- 2026-04-23: `06-playwright` Lecture 1 refined to decode `await page.getByRole('button', { name: 'Login' }).click();` immediately where it first appears, including `await`, `page`, role, name option object, dot chaining, and click action.
- 2026-04-23: `06-playwright` TypeScript note refined to clarify that `string`, `number`, and `boolean` are only the first essential types, then added practical beginner coverage for arrays, objects, `null`, `undefined`, `any`, `unknown`, `void`, and `Promise<void>`.
- 2026-04-23: `06-playwright` TypeScript note refined with a crisp beginner explanation of `async` as a function that can wait and can use `await`, plus a small `openLoginPage(page)` example.
- 2026-04-23: `06-playwright` TypeScript object section expanded for true beginners with object definition, key-value pairs, Python dict/Java HashMap comparison, object vs function, access/update syntax, `const` behavior, fixed shape, plain object vs class instance object, and object vs interface.
- 2026-04-23: `06-playwright` TypeScript functions section expanded to explain function definition vs function call, calling with arguments, storing return values, `void`, one function calling another, and calling async Playwright helpers with `await`.
- 2026-04-23: `06-playwright` TypeScript function helper example now includes explicit output for `printLoginMessage('user@example.com')`.
- 2026-04-23: `06-playwright` basics/setup notes now include inline explanation of `async ({ page })` as an async test function receiving a ready browser page from Playwright.
- 2026-04-23: `06-playwright` TypeScript note also now explains `async ({ page })` at its async helper call example for consistency.
- 2026-04-23: `06-playwright` optional values section now explains inline that `|` means OR, so `string | null` means string OR null.
- 2026-04-23: `06-playwright` imports/exports section now includes a short Java comparison explaining TypeScript `export` vs Java `public class`, and that `public/private/protected` in TS are mainly for class members.
- 2026-04-23: `06-playwright` classes section expanded with class blueprint meaning, constructor definition, `this`, object creation with `new`, TypeScript constructor shortcut, and Playwright page object creation example.
- 2026-04-23: `06-playwright` setup note now explains that generated Playwright configs often include `baseURL` as a commented example, how to activate it, and how `page.goto('/login')` combines with `baseURL`.
- 2026-04-23: `06-playwright` first test example now explicitly tells beginners to create `tests/example.spec.ts`, shows the expected project structure, explains `.ts` and `.spec.ts`, and says to run from the project root.
- 2026-04-23: `06-playwright` first test and TypeScript async helper examples replaced bracket maps with progressive breakdown style: `test(testName, functionToRun)`, split function version, then final combined Playwright syntax.
- 2026-04-23: `06-playwright` first test explanation now explicitly says `expect(...)` means verify/assert something should be true, and `toBeVisible()` is the visibility condition.
- 2026-04-23: `06-playwright` realistic first test replaced local `file:///C:/path/to/demo-page.html` example with public practice site `https://the-internet.herokuapp.com/login`, known credentials, and success message assertion; local file path is now only optional context.
- 2026-04-23: `06-playwright` locators note refined to clarify that `getByRole(..., { name })` uses accessible name, not HTML `name` attribute, and that `getByLabel()` finds the input connected by label text through `for` and matching input `id`.
- 2026-04-23: `06-playwright` setup note now includes a one-line headed vs headless explanation near the `--headed` command.
