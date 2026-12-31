
const { test, expect } = require('@playwright/test');

// Before Each
test.beforeEach(async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Alerts.html");

});


// 1. SIMPLE ALERT

test("simple alert", async ({ page }) => {

    // Listen and handle alert popup
    page.once('dialog', async dlg => {

        expect(dlg.type()).toContain("alert");

        console.log(dlg.message());

        expect(dlg.message()).toContain("I am an alert box!");

        await dlg.accept();  // Click OK

    });

    // Click button to display alert
    await page.locator(".btn-danger").click();

});



// 2. CONFIRMATION ALERT
test("confirmation alert", async ({ page }) => {

    // Click Alert with OK & Cancel tab
    await page.locator(
        "xpath=//div[@class='tabpane pullleft']/ul/li[2]/a"
    ).click();

    // Listen and handle confirmation popup
    page.once('dialog', async dlg => {

        expect(dlg.type()).toContain("confirm");

        console.log(dlg.message());

        expect(dlg.message()).toContain("Press a Button !");

        await dlg.accept();  // Click OK

        // dlg.dismiss();   // Click Cancel

    });

    // Click confirm button
    await page.locator(".btn-primary").click();

    // Verify output
    await expect(page.locator("#demo"))
        .toHaveText("You pressed Ok");

});


// 3. PROMPT ALERT


let inputvalue = "siva";

test("prompt alert", async ({ page }) => {

    // Click Alert with Textbox tab
    await page.locator(
        "xpath=//div[@class='tabpane pullleft']/ul/li[3]/a"
    ).click();

    // Listen and handle prompt popup
    page.once('dialog', async dialog => {

        expect(dialog.type()).toContain("prompt");

        console.log(dialog.message());

        expect(dialog.message()).toContain("Please enter your name");

        await dialog.accept(inputvalue);  // Enter value and click OK

        // dialog.dismiss();  // Click Cancel

    });

    // Click prompt button
    await page.locator(".btn-info").click();

    // Verify output
    await expect(page.locator("#demo1"))
        .toHaveText(`Hello ${inputvalue} How are you today`);

});


//to run the code -------npx playwright test alertprg.spec.js --headed --project=chromium
