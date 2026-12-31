import { test, expect } from '@playwright/test';

test("Drag and Drop qn", async ({ page }) => {
    await page.goto("https://webdriveruniversity.com/Actions/index.html"); // open website

    const src = page.locator('xpath=//*[@id="draggable"]'); // find drag box
    const des = page.locator('xpath=//*[@id="droppable"]'); // find drop box
    await src.dragTo(des); // drag and drop
    await page.waitForTimeout(2000);

    //mouse hover
    const mouse_hover = page.locator('.dropbtn').first(); // find hover button
    await mouse_hover.hover(); // move mouse over button
    await expect(mouse_hover).toContainText("Hover Over Me First!"); // check button text

    //double clk
    const dbl = page.locator('#double-click'); // find double click box
    await dbl.dblclick(); // double click the box
    await page.waitForTimeout(2000);
});

// ---------npx playwright test hoveranddrag.spec.js --headed --project=chromium
