# SDET-AI-Course Agent Guide

This file is the working handoff for future Codex sessions.

Read this first in every new session before making changes.

## 1. Project mission

Build a complete beginner-to-interview-ready learning repository for an `SDET + AI Automation Engineer` journey in exactly `3 months`.

This is not a normal syllabus repo.

This repo is a:
- learning system
- implementation system
- revision system
- interview prep system
- progress tracking system

## 2. Source of truth

Primary source:
- `SDET_AI_Automation_full_roadmap.pdf`

Rules:
- PDF decides what to learn.
- Repo decides how to learn it.
- Notes decide how much to learn.
- Do not skip important PDF topics.
- Do not add unnecessary depth beyond interview needs.
- Do not randomly reorder the phase flow.

## 3. Current repo structure

Top-level modules:
- `00-course-tracker/`
- `01-foundation-and-computer-basics/`
- `02-programming-fundamentals/`
- `03-web-fundamentals/`
- `04-testing-fundamentals/`
- `05-selenium/`
- `06-playwright/`
- `07-api-testing/`
- `08-database-sql-data-validation/`
- `09-git-linux-ci-cd/`
- `10-framework-architecture/`
- `11-ai-foundations/`
- `12-llm-testing/`
- `13-cloud-reliability-security/`
- `14-interview-prep/`
- `15-projects-and-learning-loop/`

## 4. Current completion state

Implemented in meaningful detail:
- `01-foundation-and-computer-basics`
- `02-programming-fundamentals`
- `03-web-fundamentals`
- `04-testing-fundamentals`
- `05-selenium`
- `06-playwright`

Scaffold only:
- `07-api-testing` onward

## 5. Content style rules

The user is a complete beginner.

Optimize for:
- fast understanding
- minimum effective depth
- clarity over completeness
- practical learning
- interview readiness

Notes must be:
- short
- crisp
- beginner-friendly
- practical
- not academic
- not essay-like
- not shallow

Short does not mean high-level only.
Every topic must remove confusion for a true beginner.

Mandatory depth rule:
- future modules must be written at least at the same depth as the current `02-programming-fundamentals` module
- do not regress to shorter, definition-only notes
- if a beginner could still ask "but how does this actually work or get used?", the note is still incomplete
- prefer one slightly longer useful note over one short shallow note

## 6. Required topic format

Every topic file should usually include:
1. What it is
2. Why it matters
3. How it works
4. How I use it
5. Small examples
6. Quick practice
7. Common mistakes
8. Where used in SDET/AI

Important:
- include beginner-friendly explanation
- include runnable code when applicable
- include topic-specific coding or thinking practice
- explain real usage, not only definitions
- explain common operations where the topic involves syntax, data structures, APIs, tools, or commands
- explain creation, access, update, and common usage patterns where applicable

Example of required depth:
- if a topic is `functions`, explain function definition, function calling, one function calling another, return values, `main()` usage, and provide small coding problems on that exact topic
- if a topic is `collections`, explain creation, access, update, common operations, when to use each structure, common mistakes, and beginner examples
- if a topic is `files/exceptions/modules`, explain actual flow, not just the keywords

## 7. Module file structure rule

Preferred module structure:

```text
module-name/
  README.md
  00-overview.md
  01-topic.md
  02-topic.md
  ...
  exercises.md
  cheatsheet.md
  interview-questions.md
  implementation/   # if needed
  practice/         # if needed
  mini-project/     # only if needed
```

Rules:
- avoid deep nesting
- avoid too many folders
- one topic usually equals one markdown file

## 8. PDF mapping rule

Every module README must clearly mention:
- which PDF module(s) it maps to
- which PDF bullet points are covered

Do not create content without explicit PDF mapping.

## 9. Implementation rule

For each concept where useful:
- add small runnable code
- keep code simple
- map code directly to the concept

Implementation notes should explain:
- what is built
- why it matters
- how to run
- how to modify

## 10. Exercise and revision rule

Every module must include:
- `exercises.md`
- `cheatsheet.md`
- `interview-questions.md`

Topic files should also include `Quick practice` where helpful.

Exercises should cover:
- basic understanding
- hands-on coding or testing
- interview-style thinking

## 11. Branch and commit strategy

Suggested branches:
- `module/foundation-computer-basics`
- `module/programming-fundamentals`
- `module/web-fundamentals`
- `module/testing-fundamentals`
- `module/selenium`
- `module/playwright`
- `module/api-testing`
- `module/llm-testing`

Commit style:
- `feat(module): add python basics notes`
- `feat(module): add selenium locators code`
- `docs(module): update cheatsheet`
- `chore(repo): update tracker`

## 12. Session startup checklist

At the start of every new session:
1. Read this `AGENTS.md`
2. Read `00-course-tracker/master-tracker.md`
3. Read `00-course-tracker/module-status.md`
4. Read `00-course-tracker/revision-log.md`
5. Read `00-course-tracker/interview-readiness.md`
6. Check which module is already complete
7. Continue the next unfinished module unless the user redirects
8. Preserve the existing note format and depth level
9. Use `02-programming-fundamentals` as the minimum acceptable depth benchmark

## 13. Session close checklist

Before ending a work session:
1. Update `00-course-tracker/module-status.md`
2. Update `00-course-tracker/revision-log.md` if revision happened
3. Update `00-course-tracker/interview-readiness.md` if readiness changed
4. Update the `Session Memory` section in this file
5. Record what was completed and what should happen next

## 14. Session memory

This section should be updated by Codex at the end of each meaningful work session.

### Last completed work

- Repo scaffold created
- `01-foundation-and-computer-basics` created with detailed beginner notes, exercises, cheatsheet, interview questions, and runnable implementation
- `02-programming-fundamentals` created with richer topic-wise detail, runnable examples, and topic-specific `Quick practice`
- Python functions topic now includes:
  - how to define and call a function
  - one function calling another
  - calling from `main()`
  - multiple examples
  - topic-specific coding practice
- `01-foundation-and-computer-basics` upgraded to the same richer content depth standard:
  - topic-wise `Quick practice`
  - clearer beginner distinctions
  - more concrete examples
  - better concept-to-debugging connection
- `02-programming-fundamentals` was further upgraded across all main topic notes:
  - more detailed beginner explanations
  - more examples and real usage guidance
  - stronger coverage for collections, files, exceptions, OOP, libraries, Java basics, and coding patterns
  - topic-wise practice expanded where needed
- `03-web-fundamentals` created to the same richer content standard:
  - topic-wise notes for HTML, CSS, JavaScript, DOM, waits, browser storage, and DevTools
  - beginner-friendly connection between web concepts and locator/wait confusion
  - exercises, cheatsheet, and interview questions added
  - small static implementation page added for DevTools and DOM practice
- `04-testing-fundamentals` created to the same richer content standard:
  - topic-wise notes for SDLC, STLC, Agile, Scrum, testing levels, testing types, test design, and bug reporting
  - stronger beginner coverage for positive, negative, happy path, and edge-case thinking
  - exercises, cheatsheet, and interview questions added
  - sample QA artifacts added: test cases, bug report, and traceability matrix
- `03-web-fundamentals` CSS selectors note refined further:
  - each basic selector now shows Selenium `By.cssSelector(...)` usage
  - each basic selector now shows Playwright `page.locator(...)` usage
  - note more clearly connects plain CSS syntax to automation locator writing for beginners
- `03-web-fundamentals` JavaScript/DOM note refined further:
  - `document.querySelector()` now has an explicit beginner explanation
  - note explains what `document` means, what `querySelector()` returns, and why JavaScript needs it before changing elements
  - note now connects `querySelector()` to Selenium and Playwright locator thinking
- `03-web-fundamentals` browser DevTools coverage refined further:
  - `Sources` tab is now included with beginner-friendly explanation
  - note explains when SDETs use Sources for JavaScript tracing and breakpoints
  - cheatsheet updated so Sources is included alongside Elements, Console, Network, and Application
- `03-web-fundamentals` was refined further across multiple beginner-confusion points:
  - JavaScript/DOM note now includes an interview-ready DOM definition
  - `querySelectorAll()` now explicitly says it returns a `NodeList`
  - DOM method examples were made self-contained by defining variables like `statusText` and `message` locally before use
  - cookies/storage note now explains browser state more clearly in the `What it is` section
  - cookie section now explains that JavaScript can use `document.cookie`, with `HttpOnly` limitation called out
  - DevTools note now includes a practical commands/actions section for Elements, Console, Network, Application, and Sources
  - Console examples now include inline comments explaining what each common command or shortcut does
- `02-programming-fundamentals` now includes a dedicated `java-vs-python-cheatsheet.md`:
  - purpose is ongoing append-style syntax comparison during coding practice
  - initial seed entry added for absolute difference: Python `abs(a - b)` vs Java `Math.abs(a - b)`
- `05-selenium` created to the same richer content standard:
  - topic-wise notes for Selenium basics, WebDriver flow, first script setup, locators, waits, common UI handling, and flaky test reduction
  - beginner-friendly explanation of what Selenium controls versus what the browser does
  - stronger beginner coverage for element-finding differences, locator choice order, explicit waits, and frame/window/alert handling
  - exercises, cheatsheet, and interview questions added
  - local practice implementation added with a small HTML page, iframe, and Python Selenium demo script
  - dedicated one-file project setup guide added for scratch-to-project Selenium revision
  - Selenium basics note further refined so the `What it is` section teaches the beginner mental model more deeply without relying on long videos
  - Selenium module was then reoriented to be Java-first:
    - core code examples now use Java syntax
    - project setup guide now uses Java + Maven + TestNG
    - implementation now includes a Java Selenium practice project verified with `mvn test`
  - Selenium setup guide was then refined again to match user preference for Gradle and enterprise structure:
    - explains what a build tool is and why teams use it
    - uses Java + Gradle + Selenium + Cucumber + TestNG in the setup note
    - shows feature files in `src/test/resources`, step definitions, hooks, driver factory, page objects, config, and runner flow from scratch
    - now also explains BDD, Cucumber, Gherkin, feature files, step definitions, and runner files before using those terms in the setup
    - now also explains TestNG and JUnit in beginner-friendly terms and uses clearer section grouping for readability
    - now also explains Gradle Wrapper clearly and treats wrapper as the preferred approach for course projects
    - now also explains Gradle `group`, `version`, and `SNAPSHOT` directly in Step 2 so beginners can read the build file without confusion
    - Step 3 now also explains how to get Gradle Wrapper from scratch, when `gradle wrapper` is used, what files it creates, and how `gradle-wrapper.properties` controls the version
    - Step 3 now also explains what `.\gradlew.bat test` means, what each part of the command does, and why wrapper-based execution is preferred for normal project work
    - Step 5 now also explains what a config file is, what kind of values it stores, and why projects keep environment values in `config.properties` instead of hardcoding them
    - setup examples now use a real practice site flow on `the-internet.herokuapp.com` instead of placeholder `example.com`, and the note now lists short real practice targets for login, dropdown, checkbox, upload, and window handling
    - the page object section now also explains what `By usernameInput = By.id("username");` means and how `By`, `findElement(...)`, and action methods are different
    - the page object section now also defines what a page object is in beginner terms before explaining why enterprises use it
    - the page object section now also makes the “what to do vs how to do it” rule more concrete with a small login example and clearer explanation of high-level flow vs low-level Selenium details
    - the step definitions section now also explicitly explains that `@Given(...)`, `@When(...)`, and `@Then(...)` annotations are the bridge that maps Gherkin lines to Java methods
    - the step definitions section now also explains Cucumber placeholders like `{string}`, common parameter types, and how multiple placeholder values map to Java method parameters by order
    - the runner section now also clarifies that Cucumber reads Gherkin and matches step definitions, while TestNG is only the execution framework around that process
    - the setup note now reflects the real Cucumber runner discovery fix: `TestRunnerTest`, explicit Gradle runner inclusion, `clean test` execution, and a common setup-problem note for successful build with `0 tests` and no browser launch
    - the runner example now also includes `tags = "@login"` and HTML/JSON report plugins, with a beginner explanation of tag filtering and what each plugin output file is for
  - Selenium locator note refined further so each common locator type now clearly explains what it actually matches in the HTML before showing usage and best-fit guidance
  - Selenium module now also includes a dedicated topic note for:
    - `Actions` class
    - mouse actions like hover, right click, and double click
    - keyboard actions like `ENTER` and shortcut combinations
    - `Robot` class as a system-level fallback, with clear distinction from Selenium `Actions`
- `06-playwright` created to the same richer content standard:
  - topic-wise notes for Playwright basics, TypeScript for Playwright, setup, locators, web-first assertions, waits, common UI handling, API + UI usage, auth reuse, framework structure, and debugging tools
  - dedicated beginner-friendly TypeScript note added inside the Playwright module so language learning stays tightly scoped to real automation needs
  - stronger beginner coverage for `page`, `locator`, `expect`, auto-waiting, `getByRole()`, `getByLabel()`, `getByTestId()`, popup handling, iframe handling, file upload, and storage state
  - exercises, cheatsheet, and interview questions added
  - local TypeScript Playwright practice implementation added with a small HTML page, iframe, upload sample, Playwright config, and sample tests
- `06-playwright` was then upgraded after direct comparison with `05-selenium` depth:
  - Playwright basics note now mirrors Selenium mental-model depth with clearer separation of Playwright, Playwright Test, browser, website, page, context, locator, assertion, and trace
  - setup note now explains Node.js, npm, `package.json`, `node_modules`, `package-lock.json`, Playwright browsers, `.cmd` commands on Windows, common setup failures, and first-test flow in more beginner detail
  - locators note now explains what each Playwright locator actually matches, when to use role/label/placeholder/text/test id/CSS/XPath, locator vs action, locator chaining, element handles, and common web-first assertions
  - UI/waits note now expands text boxes, buttons, checkboxes, radio buttons, dropdowns, dialogs, uploads, popups, iframes, auto-waiting, web-first assertions, event waits, and hard-wait replacement
  - API/auth note now expands API terms, request/response basics, API + UI design, storage state, auth reuse, setup projects, helper functions, unique data, and cleanup thinking
  - framework note now expands page objects, hooks, fixtures, config, test data, environment values, Selenium-vs-Playwright framework comparison, and practical build order
  - debugging note now expands HTML report, trace, screenshots, videos, headed/debug mode, failure types, debug lines, and a practical failure checklist

### Current content standard

Use the `Module 02` style as the baseline for future technical modules.

That means:
- slightly more detail than the original concise style
- still fast to read
- more beginner examples
- more topic-specific practice
- more explanation of actual usage and common operations
- enough detail that a beginner can answer basic interview questions from the note itself
- every technical topic should aim to be self-study friendly, not just revision-friendly

### Current best next step

Next recommended module to implement:
- `07-api-testing`

Recommended sequence after that:
- `08-database-sql-data-validation`
- `09-git-linux-ci-cd`
- `10-framework-architecture`

### Known user preference

- User wants topic-wise detail, not only high-level coverage
- User is a complete beginner
- User prefers short notes, but with enough detail to actually learn
- If a topic can cause confusion later, explain it now with a simple example
- If a topic is coding-related, include small code examples and practice
- If a concept has operations or variants, explain the commonly used ones
- Notes should be detailed enough that the user can learn from them directly, not only revise from them
- User actively reviews notes for beginner confusion and prefers examples to be locally self-explanatory
- When commands, selectors, or APIs are shown, user prefers explicit explanation of what each one does
- User wants practical tester usage connected to theory, but does not want unnecessary repetition when a concept is already covered in another note
- User is solving LeetCode side by side and wants an appendable Java vs Python comparison cheatsheet for syntax recall
- For the Java vs Python cheatsheet, user wants entries to stay crisp, numbered, and include a very short beginner-friendly definition when useful
- User chose Playwright with TypeScript, not Playwright with JavaScript, for interview preparation and placement focus
- For Playwright, user wants a dedicated TypeScript learning note inside the module itself, not as a separate broad language track
- For Playwright, user wants enough depth that the module is sufficient for serious automation work, not only basic syntax revision
- User is currently at a very early Playwright level and needs exact syntax lines decoded where they first appear, including where framework-provided variables, objects, dots, methods, and action calls come from

### Final handoff for next session

- `03-web-fundamentals` is now in a strong handoff state for moving into Selenium
- recent refinements were focused on beginner clarity, not on adding new module scope
- web fundamentals now covers:
  - HTML structure and attributes
  - CSS selectors including tag, class, id, attribute, descendant, direct child, and Selenium/Playwright usage
  - DOM basics, interview DOM definition, `querySelector()`, `querySelectorAll()`, `NodeList`, and self-contained DOM examples
  - rendering/waits basics
  - cookies, local storage, session storage, sessions, `document.cookie`, and `HttpOnly`
  - DevTools tabs: Elements, Console, Network, Application, and Sources
  - practical DevTools commands such as `document.querySelector(...)`, `document.querySelectorAll(...)`, `$0`, `$()`, `$$()`, and `$x()`
- next session should start fresh and proceed with `05-selenium`
- `05-selenium` is now in a strong handoff state for moving into Playwright
- Selenium module now covers:
  - Selenium, WebDriver, browser driver, and browser flow
  - first script setup and browser session actions
  - locator strategies including `id`, `name`, `className`, CSS, and XPath
  - waits, synchronization, and why explicit wait is stronger than fixed sleep
  - common UI handling including inputs, checkboxes, dropdowns, alerts, windows, and iframes
  - mouse and keyboard interactions through `Actions`, plus when `Robot` is a fallback
  - beginner explanation of BDD/Cucumber terms used in enterprise-style Selenium setup
  - a Java + Gradle + Cucumber + TestNG scratch setup guide that now also explains wrapper usage, config files, page objects, Gherkin mapping, Cucumber placeholders, runner tags/report plugins, and the `TestRunnerTest` + explicit Gradle include fix for `0 tests` / no browser launch
  - flaky test basics, debugging flow, and beginner good practices
  - local implementation page and Java Selenium demo for hands-on practice
- next session should start fresh and proceed with `07-api-testing`
- `06-playwright` is now in a strong handoff state for moving into API testing
- Playwright module now covers:
  - what Playwright is, what `page` and `locator` mean, and how Playwright differs from Selenium at a beginner level
  - TypeScript basics scoped specifically to Playwright work: variables, arrays, objects, functions, interfaces, classes, imports/exports, async/await, and common Playwright types like `Page` and `Locator`
  - project setup, `playwright.config.ts`, first test flow, and common run commands
  - strong locator strategy using role, label, text, test id, plus web-first assertions
  - common UI interactions including forms, checkboxes, dropdowns, dialogs, upload, popup windows, and iframes
  - what auto-waiting does and does not solve
  - API request usage, API + UI combination flow, and authentication reuse through storage state
  - framework basics including page objects, hooks, fixtures, utilities, and beginner best practices
  - debugging tools including trace, screenshots, videos, headed mode, and a practical failure checklist
  - local TypeScript implementation project with runnable sample tests against a local practice page
- Playwright module received a depth correction after user feedback that the first version was too shallow for a complete beginner; future modules should avoid only structural completeness and should compare depth against the strongest prior module before handoff
- Playwright Lecture 1 now directly decodes `await page.getByRole('button', { name: 'Login' }).click();`, including `await`, `page`, `getByRole(...)`, role, `{ name: 'Login' }`, dot chaining, and `.click()`; future modules should explain unfamiliar chained syntax at first appearance
- Playwright TypeScript note now clarifies that `string`, `number`, and `boolean` are only the first essential types, then covers practical beginner types used in automation: arrays, objects, `null`, `undefined`, `any`, `unknown`, `void`, and `Promise<void>`
- Playwright TypeScript note now includes a crisp `async` explanation: `async function = a function that can wait`, `await line = the line it waits for`, with a small `openLoginPage(page)` example
- Playwright TypeScript object section now explains objects from noob level: grouped key-value data, Python dict/Java HashMap comparison, object vs function, access/update syntax, `const` object behavior, fixed shape, plain object vs class instance object, and object vs interface
- Playwright TypeScript functions section now explicitly explains how to call functions, including definition vs call, arguments, return values, `void`, one function calling another, and calling async Playwright helper functions with `await`
- next session should start fresh and proceed with `07-api-testing`
- keep the same content depth as `02-programming-fundamentals`, refined `03-web-fundamentals`, and `05-selenium`

## 15. Progress tracker inside this file

Use this quick snapshot together with the tracker files.

| Module | State | Notes |
| --- | --- | --- |
| 01-foundation-and-computer-basics | Detailed | Now aligned much more closely to Module 02 style |
| 02-programming-fundamentals | Detailed | Fully upgraded and should be treated as the current note-depth standard |
| 03-web-fundamentals | Detailed | Covers HTML, CSS, JavaScript, DOM, waits, storage, DevTools, and a static demo |
| 04-testing-fundamentals | Detailed | Covers testing process, Agile/Scrum, testing types, design techniques, and QA artifact examples |
| 05-selenium | Detailed | Covers WebDriver flow, setup, locators, waits, common UI handling, flakiness, and local practice implementation |
| 06-playwright | Detailed | TypeScript-first Playwright module with a dedicated TypeScript note and local demo project |
| 07-api-testing | Pending | Next best implementation target |
| 08-database-sql-data-validation | Pending | Pending |
| 09-git-linux-ci-cd | Pending | Pending |
| 10-framework-architecture | Pending | Pending |
| 11-ai-foundations | Pending | Pending |
| 12-llm-testing | Pending | Pending |
| 13-cloud-reliability-security | Pending | Pending |
| 14-interview-prep | Pending | Pending |
| 15-projects-and-learning-loop | Pending | Pending |

## 16. If continuing in a new session

If the user says "continue", "proceed", or "implement next module":
- check tracker files first
- continue with the next pending module
- preserve PDF alignment
- preserve the richer Module 02 note format
- include topic-wise examples and quick practice
- match or exceed current Module 02 depth for all new content

If the user asks to refine an existing module:
- improve depth without making it essay-like
- add examples where confusion is likely
- add topic-specific coding or interview practice
- add missing common operations, beginner distinctions, and practical usage details
