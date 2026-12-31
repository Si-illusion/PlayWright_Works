import test from "@playwright/test";

import data from '../Utils/logindata.json';
test("Swag login", async ({ page }) => {

    await page.goto("https://saucedemo.com"); // open saucedemo website

    await page.getByPlaceholder("Username").fill(data.email); // type username from json data

    await page.getByPlaceholder("Password").fill(data.pass); // type password from json data

    await page.locator("#login-button").click(); // click login button
});

// npx playwright test readjson.spec.js --headed --project=chromium
