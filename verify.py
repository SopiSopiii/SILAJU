from playwright.sync_api import sync_playwright
URL = "http://localhost:8000"
errs = []
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 800})
    page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    page.goto(URL); page.wait_for_load_state("networkidle")
    print("desktop overflow:", page.evaluate("document.documentElement.scrollWidth") > page.evaluate("document.documentElement.clientWidth"))
    page.click('[data-modal="m1"]'); page.wait_for_timeout(200); print("modal title:", page.text_content("#modalTitle")); page.click("#modalClose"); page.wait_for_timeout(150); print("modal closed:", page.is_hidden("#modalOverlay"))
    page.click('button[data-filter="jembatan"]'); page.wait_for_timeout(300); print("jembatan cards:", page.locator(".project-card:not([style*='display: none'])").count()); page.click('button[data-filter="all"]'); page.wait_for_timeout(300)
    mp = browser.new_page(viewport={"width": 375, "height": 812}); mp.goto(URL); mp.wait_for_load_state("networkidle")
    print("mobile overflow:", mp.evaluate("document.documentElement.scrollWidth") > mp.evaluate("document.documentElement.clientWidth"))
    browser.close()
print("console errors:", errs if errs else "none")
