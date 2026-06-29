from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    print("Navigating to local dev server...")
    # The app runs on port 5173 for Vite
    page.goto("http://localhost:5173/")

    print("Waiting for whiteboard redirect...")
    page.wait_for_url("**/room/**")
    page.wait_for_selector('button[aria-label="Clear frame"]')

    print("Clicking Clear frame button...")
    page.locator('button[aria-label="Clear frame"]').click()

    print("Waiting for dialog...")
    page.wait_for_selector('div[role="dialog"]')

    print("Taking screenshot...")
    page.screenshot(path="/home/jules/verification/screenshot.png", full_page=True)

    context.close()
    browser.close()
    print("Done!")

with sync_playwright() as playwright:
    run(playwright)
