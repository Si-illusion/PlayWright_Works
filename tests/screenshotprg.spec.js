import { test,expect } from "@playwright/test";

test("Screenshotprg", async ({ page }) => {
    await page.goto("https://keralaproperty.in/");

    // Capture full-page screenshot
    await page.screenshot({ path: "./ScreenShot/keralaproperty.png", fullPage: true });

    // Locate the logo and capture its screenshot
    const logo = page.getByAltText("Kerala Property");
    await logo.screenshot({ path: "./ScreenShot/logo.png" });
});

// ------------------npx playwright test screenshotprg.spec.js --headed --project=chromium
