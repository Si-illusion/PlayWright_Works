import test from "@playwright/test";

test("multitab",async({context})=>{

    //open a tab
    const page1 = await context.newPage();
    await page1.goto("https://demo.guru99.com/popup.php");

    const[newpage] = await Promise.all([
        context.waitForEvent("page"),
        page1.getByRole('link',{name:"Click Here"}).click()
    ]);

    //interact with the new page
    await newpage.waitForLoadState();
    await newpage.locator("input[name='emailid']").fill("abc@gmail.com");
    await newpage.waitForTimeout(2000);
    await newpage.close();


    //retuern back to the original page
    await page1.bringToFront(); // switch back to first tab   bringToFront()---bring the original tab 
    await page1.waitForTimeout(2000);
    const title = await page1.title(); // get first tab title
    console.log("page 1 title is: " + title);

});

// ---------------npx playwright test multipletab.spec.js --headed --project=chromium