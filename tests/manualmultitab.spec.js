import {test,expect} from "@playwright/test";

test("mulitple tabs",async({page , context})=>{
    await page.goto("https://www.google.com/");
    const title = await page.title();
    console.log("PAge 1 title is " +title);

    const page2 = await context.newPage();
    await page2.goto("https://www.facebook.com/");
    const gootitle = await page2.title();
    console.log("Page 2 title is " + gootitle);
});


// ---------------npx playwright test manualmultitab.spec.js --headed --project=chromium