from pathlib import Path

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select, WebDriverWait


def main() -> None:
    demo_page = Path(__file__).with_name("demo-page.html").resolve().as_uri()
    driver = webdriver.Chrome()
    wait = WebDriverWait(driver, 10)

    try:
        driver.get(demo_page)
        driver.maximize_window()

        email_input = wait.until(EC.visibility_of_element_located((By.ID, "email")))
        email_input.clear()
        email_input.send_keys("student@example.com")

        password_input = driver.find_element(By.CSS_SELECTOR, "input[name='password']")
        password_input.send_keys("Password123")

        country_dropdown = Select(driver.find_element(By.ID, "country"))
        country_dropdown.select_by_visible_text("India")

        newsletter_checkbox = driver.find_element(By.ID, "newsletter")
        if not newsletter_checkbox.is_selected():
            newsletter_checkbox.click()

        driver.find_element(By.ID, "login-button").click()

        wait.until(
            EC.text_to_be_present_in_element((By.ID, "status"), "Login successful")
        )

        result_message = driver.find_element(By.ID, "result-message")
        print("Result:", result_message.text)

        driver.find_element(By.ID, "alert-button").click()
        wait.until(EC.alert_is_present())
        alert = driver.switch_to.alert
        print("Alert text:", alert.text)
        alert.accept()

        driver.switch_to.frame("notes-frame")
        frame_input = driver.find_element(By.ID, "frame-note")
        frame_input.send_keys("This text was typed from Selenium.")
        driver.switch_to.default_content()

        print("Title:", driver.title)
        print("URL:", driver.current_url)
    finally:
        driver.quit()


if __name__ == "__main__":
    main()
