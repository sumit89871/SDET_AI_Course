# Selenium Project Setup From Scratch

## What this is

This file is a one-place revision guide for creating a Selenium project from zero in a way that is closer to how many enterprise teams structure UI automation.

Use it when you want to:
- set up a new Selenium project on your machine
- revise the setup steps before an interview or practice session
- understand what each folder and file is doing
- start with a cleaner structure instead of a random test file

This guide uses:
- Java
- Gradle Wrapper
- Selenium
- TestNG
- Cucumber

Reason:
- Java is common in enterprise Selenium projects
- Gradle is widely used for dependency management and build automation
- Gradle Wrapper is preferred so the project controls the Gradle version
- Cucumber is commonly used in BDD-style frameworks where feature files live in `resources`
- TestNG is still common for execution, reporting, and suite control

## Why it matters

Many beginners understand Selenium concepts but still get blocked by setup questions like:
- what should I install first
- what is a build tool
- why do I need Gradle
- where should feature files go
- what is a runner file
- where do step definitions go
- where should driver setup live

If setup is unclear, the framework starts looking complicated before the real learning even begins.

This note is meant to remove that confusion.

## Core terms

Read this section first before the setup steps.

### 1. BDD and Cucumber

Before the setup, know these terms clearly.

#### What is BDD

BDD stands for Behavior-Driven Development.

Simple beginner understanding:
- describe application behavior in a readable step-by-step style
- focus on what user does and what result should happen
- make scenarios easier for QA, developers, and business people to read

Example idea:

```gherkin
Scenario: Successful login
  Given user is on login page
  When user enters valid credentials
  Then user should land on home page
```

This is more readable than jumping directly into code.

#### What is Cucumber

Cucumber is a tool/framework used to run BDD-style scenarios.

Simple beginner understanding:
- BDD = the style or approach
- Cucumber = the tool that helps execute that style

Cucumber reads feature files written in Gherkin and connects them to Java code.

#### What is Gherkin

Gherkin is the readable language used in Cucumber feature files.

Common words:
- `Feature`
- `Scenario`
- `Given`
- `When`
- `Then`
- `And`

Simple meaning:
- `Given` -> starting condition
- `When` -> action
- `Then` -> expected result

#### What is a feature file

A feature file is the file where BDD scenarios are written.

Example:

```text
src/test/resources/features/login.feature
```

Why it matters:
- it stores readable test scenarios
- it is not Java code
- that is why it usually goes under `resources`

#### What are step definitions

Step definitions are Java methods that implement the lines written in the feature file.

Simple beginner understanding:
- feature file says what to do
- step definition contains the Java code that actually does it

#### What is a runner file

The runner file starts the Cucumber execution.

Simple beginner understanding:
- feature file = readable test
- step definition = Java implementation
- runner = execution starting point

#### Do all Selenium frameworks use BDD/Cucumber

No.

Some Selenium frameworks use:
- plain TestNG or JUnit tests

Some use:
- Cucumber + TestNG
- Cucumber + JUnit

So Cucumber is common, but not mandatory.

This setup note uses it because many enterprise teams do use this structure, and beginners often see it in interviews and real frameworks.

### 2. TestNG and JUnit

`TestNG` and `JUnit` are Java testing frameworks.

Simple beginner understanding:
- Selenium automates the browser
- TestNG or JUnit helps organize and run the tests

So:
- Selenium = browser automation tool/library
- TestNG/JUnit = test execution framework

#### What JUnit is

`JUnit` is a very common Java testing framework.

Simple beginner understanding:
- widely used in Java projects
- very common in developer testing
- can also be used with Selenium

#### What TestNG is

`TestNG` is another Java testing framework.

Simple beginner understanding:
- very common in Selenium automation projects
- gives stronger execution features for QA-style automation

Examples of why teams use TestNG:
- grouping tests
- controlling execution
- parallel runs
- suite-based execution

#### Easy difference

- `JUnit` -> common in general Java/developer testing
- `TestNG` -> very common in Selenium and QA automation frameworks

This setup note uses `TestNG` because many enterprise Selenium frameworks use it together with Cucumber.

## What is a build tool

A build tool is a tool that helps manage and automate the technical work around your code.

In simple words, a build tool helps your project do things like:
- download libraries
- compile code
- run tests
- organize tasks
- create reports or build outputs

Without a build tool, you would have to manage many things manually:
- download Selenium jar files yourself
- add every dependency one by one
- keep track of versions manually
- figure out how to compile and run everything yourself

That becomes messy very fast in real projects.

### What Gradle does for you

Gradle helps you:
- declare dependencies in one place
- run tests with simple commands
- manage project tasks
- keep the project reproducible on another machine

So instead of manually setting up everything, you define project rules in files like:
- `build.gradle`
- `settings.gradle`

Then Gradle follows those instructions.

### What is Gradle Wrapper

Gradle Wrapper is the project-level way to run Gradle.

Simple beginner understanding:
- `gradle` = globally installed Gradle on your machine
- `gradlew` / `gradlew.bat` = Gradle launcher that belongs to the project

Why teams prefer wrapper:
- everyone uses the same Gradle version
- CI uses the same Gradle version
- beginners do not need to manage Gradle version differences manually

Typical wrapper files:
- `gradlew`
- `gradlew.bat`
- `gradle/wrapper/gradle-wrapper.properties`
- `gradle/wrapper/gradle-wrapper.jar`

Project rule for this course:
- for our Gradle-based projects, prefer Gradle Wrapper
- so use `gradlew` or `gradlew.bat` instead of depending on global `gradle`

### Why enterprises use build tools

Enterprise teams need consistency.

If 10 people work on the same automation framework, they need:
- the same dependency versions
- the same folder structure
- the same test execution method
- the same repeatable project setup

That is why build tools are not optional in serious frameworks. They are part of the foundation.

### Gradle vs Maven in simple words

Both Gradle and Maven are common Java build tools.

Simple difference:
- Maven is more XML-driven and convention-heavy
- Gradle is more script-driven and flexible

Your preference for Gradle is completely valid.
Many companies use Gradle successfully for test automation frameworks.

## What you need before starting

Install these first:
- Java JDK
- IntelliJ IDEA or VS Code
- Google Chrome or Microsoft Edge
- internet access for dependency download
- optional but useful: Git

Check Java:

```bash
java -version
```

Check Java compiler also:

```bash
javac -version
```

Important:
- you do not need global Gradle if the project already has wrapper files
- many enterprise projects prefer wrapper instead of global Gradle

## Project setup flow

The beginner-friendly enterprise-style setup flow is:
1. create the project folder
2. add Gradle build files
3. add Gradle Wrapper
4. create the standard source folders
5. add Selenium, TestNG, and Cucumber dependencies
6. create the driver and config foundation
7. add a feature file in `resources`
8. add step definitions
9. add a runner file
10. run the framework

## Setup steps

Follow these steps in order.

## Step 1: Create the project folder

Example project name:

```text
selenium-gradle-framework
```

Example:

```bash
mkdir selenium-gradle-framework
cd selenium-gradle-framework
```

## Step 2: Create the Gradle files

Create:

```text
build.gradle
settings.gradle
```

Keep these files in the project root folder.

Simple beginner understanding:
- project root = the main top-level project folder
- do not keep these inside `src/`
- do not keep these inside `src/main/java` or `src/test/java`

Example:

```text
selenium-gradle-framework/
  build.gradle
  settings.gradle
  src/
```

### File 1: `settings.gradle`

```gradle
rootProject.name = 'selenium-gradle-framework'
```

### File 2: `build.gradle`

```gradle
plugins {
    id 'java'
}

group = 'com.learning'
version = '1.0-SNAPSHOT'

repositories {
    mavenCentral()
}

dependencies {
    implementation 'org.seleniumhq.selenium:selenium-java:4.21.0'
    implementation 'io.cucumber:cucumber-java:7.18.0'

    testImplementation 'org.testng:testng:7.10.2'
    testImplementation 'io.cucumber:cucumber-testng:7.18.0'
}

test {
    useTestNG()
    scanForTestClasses = false
    include '**/TestRunnerTest.class'
}
```

### What each part does

- `plugins { id 'java' }` -> tells Gradle this is a Java project
- `group = 'com.learning'` -> gives the project a group name or namespace, usually used to identify which organization, team, or package style the project belongs to
- `version = '1.0-SNAPSHOT'` -> gives the project a version number; `SNAPSHOT` means this is still a working version, not a final release build
- `repositories { mavenCentral() }` -> tells Gradle where to download dependencies from
- `dependencies` -> lists the libraries your framework needs
- `implementation` -> for libraries needed by code inside `src/main/java`
- `testImplementation` -> for libraries needed only by code inside `src/test/java`
- `test { useTestNG() }` -> tells Gradle to run tests using TestNG
- `scanForTestClasses = false` -> tells Gradle not to guess which test classes to run
- `include '**/TestRunnerTest.class'` -> tells Gradle to run this exact compiled runner class

## Step 3: Add Gradle Wrapper

Preferred project approach:
- use wrapper for project execution

### How to get Gradle Wrapper from scratch

There are 2 common cases.

#### Case 1: Wrapper files are already present in the project

Then you do not need to create anything.

Just use:
- `gradlew.bat` on Windows
- `./gradlew` on Mac/Linux

#### Case 2: Wrapper files are not present yet

Then you must generate them once.

Most common command:

```bash
gradle wrapper
```

What this does:
- creates wrapper files inside your project
- links the project to a Gradle version
- allows future project commands to run through wrapper

After that, you will usually get:
- `gradlew`
- `gradlew.bat`
- `gradle/wrapper/gradle-wrapper.jar`
- `gradle/wrapper/gradle-wrapper.properties`

#### What `.\gradlew.bat test` means

After wrapper is created, this becomes the normal Windows command for project work:

```powershell
.\gradlew.bat test
```

What each part means:
- `.\` -> run from the current project folder
- `gradlew.bat` -> Windows Gradle Wrapper file
- `test` -> tells Gradle to run the test task

Why we use this instead of plain `gradle test`:
- wrapper makes the project use its own Gradle version
- all team members can run the same project setup more consistently
- CI/CD can also use the same Gradle version
- after wrapper is created, normal project work should usually use wrapper commands

Simple beginner rule:
- `gradle wrapper` -> create the wrapper files once
- `.\gradlew.bat test` -> use the wrapper to run project tests afterward

#### Important beginner point

Wrapper is usually not downloaded as a separate installer.

Normal flow is:
1. install or have Gradle once
2. run `gradle wrapper`
3. wrapper files get created in the project
4. after that, use wrapper commands for the project

#### If global Gradle is not installed yet

Then first install Gradle on your machine once.

After installation, go to project root and run:

```bash
gradle wrapper
```

Then for normal project work, use:

```powershell
.\gradlew.bat test
```

Simple beginner understanding:
- global `gradle` helps create the wrapper the first time
- project wrapper is what you use afterward

#### How wrapper knows which Gradle version to use

Inside this file:

```text
gradle/wrapper/gradle-wrapper.properties
```

you will see something like:

```properties
distributionUrl=https\://services.gradle.org/distributions/gradle-8.10-bin.zip
```

Meaning:
- wrapper reads this URL
- downloads that Gradle version
- uses that version for the project

If wrapper is already present, you will usually see:

```text
gradlew
gradlew.bat
gradle/
  wrapper/
```

After wrapper exists, Windows users usually run:

```powershell
.\gradlew.bat test
```

Mac/Linux users usually run:

```bash
./gradlew test
```

## Step 4: Create the enterprise-style folder structure

Create this structure:

```text
selenium-gradle-framework/
  build.gradle
  settings.gradle
  src/
    main/
      java/
        config/
          ConfigReader.java
        driver/
          DriverFactory.java
        hooks/
          Hooks.java
        pages/
          LoginPage.java
        utils/
          WaitUtils.java
    test/
      java/
        runners/
          TestRunnerTest.java
        stepdefinitions/
          LoginSteps.java
      resources/
        config/
          config.properties
        features/
          login.feature
```

One-line Windows Command Prompt command:

```cmd
mkdir src\main\java\config src\main\java\driver src\main\java\hooks src\main\java\pages src\main\java\utils src\test\java\runners src\test\java\stepdefinitions src\test\resources\config src\test\resources\features
```

## Why this structure is used

This structure separates responsibilities clearly.

### Part 1: `src/main/java`

This is where reusable framework code goes.

Examples:
- driver setup
- configuration reading
- page classes
- utility methods
- hooks

Think of this as the framework support layer.

### Part 2: `src/test/java`

This is where test execution-related code goes.

Examples:
- step definitions
- runner files
- actual test-oriented classes

Think of this as the execution layer.

### Part 3: `src/test/resources`

This is where non-Java test assets go.

Examples:
- feature files
- environment config
- test data files

This is why feature files usually live under `resources`.
They are not Java classes. They are test input assets.

## Step 5: Create the config file

### What is a config file

A config file stores project settings in one place.

Simple beginner understanding:
- code tells the framework what to do
- config tells the framework which values to use

Examples of config values:
- browser name
- base URL
- environment name
- timeout value
- username for a test environment

### Why we need it

Without a config file, you may hardcode values directly inside Java classes.

That creates problems:
- the same value gets repeated in many places
- changing environment becomes harder
- test code becomes less clean

With a config file:
- values stay in one place
- framework code stays cleaner
- switching from one environment to another becomes easier

Create:

```text
src/test/resources/config/config.properties
```

Add:

```properties
browser=chrome
baseUrl=https://the-internet.herokuapp.com
```

## Why this matters

You should not hardcode every environment detail inside your test classes.

Config files help you separate:
- framework code
- environment values

That makes maintenance easier later.

## Step 6: Create the driver factory

Create:

```text
src/main/java/driver/DriverFactory.java
```

Add:

```java
package driver;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

public class DriverFactory {

    private static WebDriver driver;

    public static WebDriver getDriver() {
        return driver;
    }

    public static void initDriver() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
    }

    public static void quitDriver() {
        if (driver != null) {
            driver.quit();
            driver = null;
        }
    }
}
```

## Why use a driver factory

Because enterprise projects do not usually create browser setup code in every step definition file.

This centralizes browser management.

That helps with:
- reuse
- maintenance
- cleaner code

## Step 7: Create hooks

Create:

```text
src/main/java/hooks/Hooks.java
```

Add:

```java
package hooks;

import driver.DriverFactory;
import io.cucumber.java.After;
import io.cucumber.java.Before;

public class Hooks {

    @Before
    public void setUp() {
        DriverFactory.initDriver();
    }

    @After
    public void tearDown() {
        DriverFactory.quitDriver();
    }
}
```

## What hooks do

Hooks run before or after scenarios.

Common use:
- start browser before scenario
- close browser after scenario

This is cleaner than writing browser startup and shutdown inside every test step.

## Step 8: Create the page object

Create:

```text
src/main/java/pages/LoginPage.java
```

Add:

```java
package pages;

import driver.DriverFactory;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {

    WebDriver driver = DriverFactory.getDriver();

    By usernameInput = By.id("username");
    By passwordInput = By.id("password");
    By loginButton = By.cssSelector("button.radius");
    By flashMessage = By.id("flash");

    public void openLoginPage() {
        driver.get("https://the-internet.herokuapp.com/login");
    }

    public void enterUsername(String username) {
        driver.findElement(usernameInput).sendKeys(username);
    }

    public void enterPassword(String password) {
        driver.findElement(passwordInput).sendKeys(password);
    }

    public void clickLogin() {
        driver.findElement(loginButton).click();
    }

    public String getFlashMessage() {
        return driver.findElement(flashMessage).getText();
    }
}
```

### What `By usernameInput = By.id("username");` means

This line creates a locator.

Simple beginner understanding:
- `By` is a Selenium class used to define how an element should be found
- `By.id("username")` means find the element whose HTML `id` is `username`
- `usernameInput` is just a Java variable storing that locator

Important:
- this line does not click or type
- this line also does not find the element immediately
- it only stores the rule for finding that element

The real finding happens later in code like:

```java
driver.findElement(usernameInput).sendKeys(username);
```

How to read this:
- `driver.findElement(usernameInput)` -> use the stored locator to find the element
- `.sendKeys(username)` -> type into that element

Why we write locators like this:
- code stays cleaner
- locators are reusable
- if the locator changes, you update it in one place

Simple memory rule:
- `By` defines how to find
- `findElement(...)` actually finds
- `click()` or `sendKeys()` actually performs the action

## Why page objects are used

### What a page object is

A page object is a Java class that represents one web page, or one important part of a page, in your automation framework.

Simple beginner understanding:
- page object stores locators of that page
- page object stores actions you perform on that page
- test code or step definitions use those actions instead of writing Selenium code everywhere

For example, a login page object may contain:
- username field locator
- password field locator
- login button locator
- methods like `enterUsername()`, `enterPassword()`, and `clickLogin()`

Simple memory rule:
- test or step definition describes the flow or intention
- page object contains the Selenium steps for that page

In simpler words:
- test or step definition says: login with valid username and password
- page object contains the actual code: find username box, type text, find password box, click login button

Small example:

```java
loginPage.enterUsername("tomsmith");
loginPage.enterPassword("SuperSecretPassword!");
loginPage.clickLogin();
```

Here:
- the test is describing the action at a high level
- the page object hides the low-level Selenium details like locators and `findElement(...)`

Because enterprises usually separate:
- page actions
- test logic

This means:
- locators stay in one place
- page methods stay in one place
- tests become easier to read

## Step 9: Create the feature file

Create:

```text
src/test/resources/features/login.feature
```

Add:

```gherkin
Feature: Login

  Scenario: Successful login
    Given user is on the login page
    When user enters username "tomsmith"
    And user enters password "SuperSecretPassword!"
    And user clicks the login button
    Then user should be logged in
```

## Why feature files go in `resources`

Because feature files are not Java code.

They are test specification files.
That is why they belong in:

```text
src/test/resources/features/
```

This is the most common and clean location for them.

## Step 10: Create step definitions

Create:

```text
src/test/java/stepdefinitions/LoginSteps.java
```

Add:

```java
package stepdefinitions;

import static org.testng.Assert.assertTrue;

import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import pages.LoginPage;

public class LoginSteps {

    LoginPage loginPage = new LoginPage();

    @Given("user is on the login page")
    public void userIsOnTheLoginPage() {
        loginPage.openLoginPage();
    }

    @When("user enters username {string}")
    public void userEntersUsername(String username) {
        loginPage.enterUsername(username);
    }

    @And("user enters password {string}")
    public void userEntersPassword(String password) {
        loginPage.enterPassword(password);
    }

    @And("user clicks the login button")
    public void userClicksTheLoginButton() {
        loginPage.clickLogin();
    }

    @Then("user should be logged in")
    public void userShouldBeLoggedIn() {
        assertTrue(loginPage.getFlashMessage().contains("You logged into a secure area!"));
    }
}
```

## What step definitions do

They connect:
- Gherkin steps in the feature file
- Java code that performs the actions

So the feature file is readable business-style input, and the step definition is the Java implementation behind it.

Important beginner point:

```java
@Given("user is on the login page")
```

is the connection point between Gherkin and Java code.

How to read it:
- `Given user is on the login page` is written in the feature file
- `@Given("user is on the login page")` tells Cucumber which Java method matches that step
- when the text matches, Cucumber runs that Java method

Simple memory rule:
- feature file = readable step
- annotation text = matching bridge
- method body = actual automation code

Also remember:
- Cucumber mainly matches the text inside `@Given(...)`, `@When(...)`, `@Then(...)`
- the Java method name itself does not need to match the Gherkin sentence exactly

### What `{string}` means

`{string}` is a Cucumber placeholder.

It means a string value will come from the feature file and Cucumber will pass it into the Java method parameter.

Example:

Feature file:

```gherkin
When user enters username "tomsmith"
```

Step definition:

```java
@When("user enters username {string}")
public void userEntersUsername(String username) {
    loginPage.enterUsername(username);
}
```

How to read this:
- `"tomsmith"` is the actual value written in Gherkin
- `{string}` tells Cucumber to capture that value
- `String username` receives that value in Java

### Common placeholder types

- `{string}` -> for text values
- `{int}` -> for whole numbers
- `{double}` -> for decimal numbers
- `{word}` -> for one single word without spaces

Beginner note:
- `{string}` values are usually written in quotes in the feature file
- `{int}` and `{double}` are usually written without quotes

### Passing multiple values

You can use more than one placeholder in the same step.

Example:

```gherkin
When user logs in with username "tomsmith" and password "SuperSecretPassword!"
```

```java
@When("user logs in with username {string} and password {string}")
public void userLogsInWithUsernameAndPassword(String username, String password) {
    loginPage.enterUsername(username);
    loginPage.enterPassword(password);
}
```

Rule:
- first placeholder maps to first method parameter
- second placeholder maps to second method parameter
- order matters

## Step 11: Create the runner file

Create:

```text
src/test/java/runners/TestRunnerTest.java
```

Add:

```java
package runners;

import io.cucumber.testng.AbstractTestNGCucumberTests;
import io.cucumber.testng.CucumberOptions;

@CucumberOptions(
    features = "src/test/resources/features",
    glue = {"stepdefinitions", "hooks"},
    tags = "@login",
    plugin = {
        "pretty",
        "html:build/reports/cucumber/cucumber.html",
        "json:build/reports/cucumber/cucumber.json"
    }
)
public class TestRunnerTest extends AbstractTestNGCucumberTests {
}
```

### What each runner option means

- `features = "src/test/resources/features"` -> tells Cucumber where the feature files are
- `glue = {"stepdefinitions", "hooks"}` -> tells Cucumber where step definitions and hooks are
- `tags = "@login"` -> tells Cucumber to run only scenarios tagged with `@login`
- `plugin = {...}` -> tells Cucumber what output or report files to generate

### What `tags = "@login"` means

This is used to filter which scenarios should run.

Example feature file:

```gherkin
@login
Scenario: Successful login
  Given user is on the login page
  When user enters username "tomsmith"
  And user enters password "SuperSecretPassword!"
  And user clicks the login button
  Then user should be logged in
```

Meaning:
- if a scenario has `@login`, Cucumber will run it
- if a scenario does not have `@login`, Cucumber will skip it in this runner setup

Why this is useful:
- run only smoke tests
- run only login scenarios
- run only regression scenarios
- avoid running everything every time

### What the plugin entries do

```java
plugin = {
    "pretty",
    "html:build/reports/cucumber/cucumber.html",
    "json:build/reports/cucumber/cucumber.json"
}
```

- `"pretty"` -> gives cleaner readable output in the console
- `"html:build/reports/cucumber/cucumber.html"` -> creates an HTML report file
- `"json:build/reports/cucumber/cucumber.json"` -> creates a JSON report file

Simple beginner understanding:
- console output helps you watch execution
- HTML report helps you open a readable result in browser
- JSON report is useful for tools, integrations, or advanced reporting later

## What the runner file is

The runner file tells Cucumber:
- where the feature files are
- where the step definitions and hooks are
- how the framework should execute

### Why Cucumber runs with TestNG here

Cucumber and TestNG do different jobs.

Simple beginner understanding:
- Gherkin is the readable language in the feature file
- Cucumber reads Gherkin and matches it with Java step definitions
- TestNG helps execute the tests in a Java test framework style

Important:
- Cucumber does not use TestNG to convert Gherkin into Java
- Cucumber itself reads the feature file and matches `@Given`, `@When`, `@Then` methods
- TestNG is used as the execution framework around that process

So in this setup:
- Cucumber understands the feature file
- Cucumber connects the step text to Java code
- TestNG helps run that Cucumber execution

### Important runner discovery note

If `.\gradlew.bat test` shows `BUILD SUCCESSFUL` but:
- no browser opens
- no scenario runs
- nothing visible happens

then one common reason is:
- Gradle did not execute the Cucumber runner class at all

That can happen when the runner class name does not match Gradle test discovery rules.

Simple beginner-safe fix:
- use a runner class name like `TestRunnerTest`
- explicitly include that class in `build.gradle`

That is why this note uses:
- `TestRunnerTest.java`
- `include '**/TestRunnerTest.class'`

Simple beginner understanding:
- feature file = what to test
- step definition = how to perform the step
- runner = where to start execution from

## Step 12: Run the framework

From project root:

```powershell
.\gradlew.bat clean test
```

Mac/Linux:

```bash
./gradlew clean test
```

## Real beginner practice websites

These are good public demo pages for learning Selenium with real browser behavior.

### 1. Login testing

Website:
- `https://the-internet.herokuapp.com/login`

What to test:
- valid login
- invalid login
- empty username
- empty password

Known working credentials:
- username: `tomsmith`
- password: `SuperSecretPassword!`

### 2. Dropdown testing

Website:
- `https://the-internet.herokuapp.com/dropdown`

What to test:
- select by visible text
- select by value
- verify selected option

### 3. Checkbox testing

Website:
- `https://the-internet.herokuapp.com/checkboxes`

What to test:
- check whether checkbox is already selected
- click checkbox
- verify selected state with `isSelected()`

### 4. File upload testing

Website:
- `https://the-internet.herokuapp.com/upload`

What to test:
- upload a local file using `sendKeys(filePath)`
- click upload
- verify uploaded file name appears

### 5. Window handling

Website:
- `https://the-internet.herokuapp.com/windows`

What to test:
- click the link
- switch to new window
- verify new page text

Simple beginner reason:
- these pages are built for testing practice
- they are easier than random production websites
- locators and expected behavior are clearer for first-time setup

## What should happen

If the setup is correct:
- Gradle resolves dependencies
- the runner starts execution
- Cucumber reads feature files
- hooks start the browser
- step definitions execute Selenium actions
- browser closes after execution

## Why enterprises prefer this style

Because this structure separates concerns properly:

- `features/` -> business-readable scenarios
- `stepdefinitions/` -> test step implementation
- `pages/` -> page actions and locators
- `hooks/` -> setup and teardown
- `driver/` -> browser management
- `config/` -> environment values
- `runner/` -> execution entry point

That makes the framework easier to:
- scale
- maintain
- review
- debug

## Common beginner mistakes

- keeping feature files in the wrong folder
- writing all Selenium code directly inside step definitions
- creating browser setup in every class
- not separating page actions from test logic
- not understanding what the runner file does
- mixing framework code and test data everywhere

## Common setup problem: build successful but browser does not open

This usually does not mean Selenium is broken.

One very common beginner case is:
- Gradle build succeeds
- but 0 tests actually run
- so Cucumber never starts
- hooks never run
- browser never launches

Why this happens:
- Gradle compiled the project
- but did not execute the runner class

Typical signs:
- `.\gradlew.bat test` shows `BUILD SUCCESSFUL`
- no browser opens
- no feature scenario output appears
- Gradle test report shows `0 tests`

What to check:
- runner class name should be something Gradle can pick up, such as `TestRunnerTest`
- `build.gradle` should explicitly include that runner class
- use `useTestNG()` because this setup runs Cucumber through TestNG

Simple memory rule:
- no runner execution = no Cucumber execution
- no Cucumber execution = no hooks
- no hooks = no browser

## How I would build this in practice

My practical order:
1. create Gradle files
2. add wrapper
3. confirm dependencies resolve
4. create source folders
5. create driver factory
6. create hooks
7. create one feature file
8. create one step definition class
9. create one runner
10. run one simple scenario first with `.\gradlew.bat clean test`

This order reduces confusion because it separates:
- environment problems
- dependency problems
- browser startup problems
- framework structure problems
- actual test logic problems

## Quick revision checklist

- [ ] Java is installed
- [ ] `build.gradle` exists
- [ ] `settings.gradle` exists
- [ ] Gradle Wrapper files exist
- [ ] Selenium dependency is added
- [ ] TestNG dependency is added
- [ ] Cucumber dependency is added
- [ ] feature file exists inside `src/test/resources/features`
- [ ] step definitions exist inside `src/test/java/stepdefinitions`
- [ ] runner file exists inside `src/test/java/runners`
- [ ] runner file name is `TestRunnerTest.java`
- [ ] hooks exist for browser setup and teardown
- [ ] browser opens and closes correctly

## Quick practice

1. Create a folder called `selenium-gradle-framework`.
2. Create `build.gradle` and `settings.gradle`.
3. Add Gradle Wrapper.
4. Add Selenium, TestNG, and Cucumber dependencies.
5. Create the folder structure shown above.
6. Add one `login.feature`.
7. Add `LoginSteps.java`.
8. Add `TestRunnerTest.java`.
9. Run `.\gradlew.bat clean test`.

## Where used in SDET/AI

- enterprise Selenium framework setup
- interview explanation of real-world UI automation structure
- beginner transition from plain scripts to maintainable framework thinking
- BDD-style automation project setup
