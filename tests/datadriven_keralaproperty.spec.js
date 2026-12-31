import { test, expect } from "@playwright/test";
import testdata from '../Utils/testdata.json';

test("Kerala Property", async ({ page }) => {
    await page.goto("https://keralaproperty.in/"); // open kerala property home page
    await page.locator("//a[normalize-space()='Login / Signup']").click(); // click login link
    await page.waitForTimeout(2000); // wait 2 seconds
});

test.describe("Kerala Property Login Test", function () {
    for (let data of testdata) {
        test(`Kerala Property Login ${data.email}`, async ({ page }) => {
            await page.goto("https://keralaproperty.in/member/login/"); // open login page
            await page.locator("#ulogin").fill(data.email); // type username from json data
            await page.locator("#upass").fill(data.pass); // type password from json data
            await page.locator("#sub_logbtn").click(); // click login button
        });
    }
});

// npx playwright test datadriven_keralaproperty.spec.js --headed --project=chromium
