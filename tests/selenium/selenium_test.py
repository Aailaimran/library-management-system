from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By


def main():
    options = Options()
    options.add_argument("--headless")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.binary_location = "/usr/bin/chromium"

    driver = webdriver.Chrome(service=Service("/usr/bin/chromedriver"), options=options)

    try:
        try:
            driver.get("http://app:5000")
            body = driver.find_element(By.TAG_NAME, "body")
            assert body is not None
            print("Test 1 PASSED")
        except Exception as error:
            print(f"Test 1 FAILED: {error}")

        try:
            username_input = driver.find_element(By.NAME, "username")
            password_input = driver.find_element(By.NAME, "password")
            username_input.clear()
            username_input.send_keys("admin")
            password_input.clear()
            password_input.send_keys("admin123")
            submit_button = driver.find_element(By.CSS_SELECTOR, 'button[type="submit"]')
            submit_button.click()
            print("Test 2 PASSED")
        except Exception as error:
            print(f"Test 2 FAILED: {error}")
    finally:
        driver.quit()


if __name__ == "__main__":
    main()