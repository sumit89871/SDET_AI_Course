import java.nio.file.Path;
import java.time.Duration;
import java.util.Set;
import org.openqa.selenium.Alert;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.annotations.Test;

public class SeleniumPracticeDemo {

    @Test
    public void runLocalPracticeFlow() {
        String demoPage = Path.of("demo-page.html").toAbsolutePath().toUri().toString();
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        try {
            driver.get(demoPage);
            driver.manage().window().maximize();

            WebElement emailInput = wait.until(
                ExpectedConditions.visibilityOfElementLocated(By.id("email"))
            );
            emailInput.clear();
            emailInput.sendKeys("student@example.com");

            WebElement passwordInput = driver.findElement(By.cssSelector("input[name='password']"));
            passwordInput.sendKeys("Password123");

            Select countryDropdown = new Select(driver.findElement(By.id("country")));
            countryDropdown.selectByVisibleText("India");

            WebElement newsletterCheckbox = driver.findElement(By.id("newsletter"));
            if (!newsletterCheckbox.isSelected()) {
                newsletterCheckbox.click();
            }

            driver.findElement(By.id("login-button")).click();

            wait.until(
                ExpectedConditions.textToBePresentInElementLocated(
                    By.id("status"),
                    "Login successful"
                )
            );

            WebElement resultMessage = driver.findElement(By.id("result-message"));
            System.out.println("Result: " + resultMessage.getText());

            driver.findElement(By.id("alert-button")).click();
            wait.until(ExpectedConditions.alertIsPresent());
            Alert alert = driver.switchTo().alert();
            System.out.println("Alert text: " + alert.getText());
            alert.accept();

            driver.switchTo().frame("notes-frame");
            WebElement frameInput = driver.findElement(By.id("frame-note"));
            frameInput.sendKeys("This text was typed from Selenium Java.");
            driver.switchTo().defaultContent();

            Set<String> allWindows = driver.getWindowHandles();
            System.out.println("Window count: " + allWindows.size());
            System.out.println("Title: " + driver.getTitle());
            System.out.println("URL: " + driver.getCurrentUrl());
        } finally {
            driver.quit();
        }
    }
}
