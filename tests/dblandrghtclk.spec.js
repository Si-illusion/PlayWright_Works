import { test, expect } from '@playwright/test';

test('Double and Right click', async ({ page }) => {

    await page.goto("https://demoqa.com/buttons");
    await page.waitForLoadState();                   // Wait until the page finishes loading

    // double click
    const doubleclk = await page.locator("#doubleClickBtn").dblclick();        // Perform double click
    await expect(page.locator("#doubleClickMessage")).toHaveText("You have done a double click");        // Verify text after double click
    await page.waitForTimeout(2000);

    //right click
    const rtclk = await page.locator("#rightClickBtn").click({ button: 'right' }); // Perform right click
    await expect(page.locator("#rightClickMessage")).toHaveText("You have done a right click");          // Verify right click message
    await page.waitForTimeout(2000);
});




//-----npx playwright test dblandrghtclk.spec.js --headed --project=chromium