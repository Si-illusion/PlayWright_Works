import test from "@playwright/test";

test("Swag", async({page})=>{
   await page.goto("https://www.saucedemo.com/");
    const actual_title=await page.title();
    console.log("SwagLab Title: "+actual_title);
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator("#user-name").fill("standard_user"); //located by ID
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.locator('xpath=//*[@id="login-button"]').click(); //located Xpath
})