import {test , expect} from "@playwright/test";

test("singlefile",async ({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.mouse.wheel(0,2000);

    const single = page.locator("#singleFileInput");
    await single.setInputFiles("C:/Users/learn/OneDrive/Pictures/Screenshots/Screenshot 2026-12-09 092906.png");
    await page.waitForTimeout(2000);

    const multi = page.locator("#multipleFilesInput");
    await multi.setInputFiles([
        "C:/Users/learn/OneDrive/Pictures/Screenshots/Screenshot 2026-12-03 103926.png",
        "C:/Users/learn/OneDrive/Pictures/Screenshots/Screenshot 2026-12-04 092037.png"
    ]);
    await page.waitForTimeout(2000);
});

//--------- npx playwright test fileupdprg.spec.js --headed --project=chromium