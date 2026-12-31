import {test , expect} from "@playwright/test";

test("Iframe Handling", async ({page}) =>{

    await page.goto("https://vinothqaacademy.com/iframe/");

    const allframes = page.frames(); // get all frames on page
    console.log("Total no of frames = " + allframes.length); // print total frames count

    for (let f of allframes) {
        console.log("frameName = " + f.name()); // print frame name
        console.log("frameUrl = " + f.url()); // print frame url
        //await page.waitForTimeout(2000)
    }

    //access the iframe using name or url
    await page.waitForTimeout(2000);
    const firstframe = await page.frame("employeetable"); // find frame by name
    await firstframe.locator("#nameInput").fill("abcd"); // type name inside frame
    await page.waitForTimeout(2000);

    // const firstframe = page.frameLocator('iframe[name="employeetable"]'); // locate iframe by name
    // await firstframe.locator("#nameInput").fill("abcd");
})


//------- npx playwright test iframeprg.spec.js --headed --project=chromium