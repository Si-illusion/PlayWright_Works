import { test,expect } from '@playwright/test';

test.use({viewport:{width:1482,height:814}}) // set a fixed viewport size

test("maximize", async ({ page }) => {

    console.log(await page.viewportSize().width);
    console.log(await page.viewportSize().height);

    await page.goto("https://www.google.com/");
});
