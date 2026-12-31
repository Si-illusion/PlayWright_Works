import { test, expect } from '@playwright/test';

test("Rishi Herbal Site",async({page})=>{
    await page.goto("https://rishiherbalindia.linker.store/");

    //Page title comparison
    const actl_title=await page.title();
    console.log("Rishi Herbals Site Title: "+actl_title);
    await expect(page).toHaveTitle("Rishi Herbal India");

    //Logo visible
    const logo= await page.getByTitle("Rishi Herbal India-logo");
    await expect(logo).toBeVisible();
    console.log("Logo is visible");

    //Search shampoo
    const search=await page.getByPlaceholder("Search Product").fill("shampoo");
    const search_icon=await page.locator('xpath=//*[@id="search"]/span/button').click();
    await page.waitForTimeout(2000);

    //verify search text
    const text=await page.locator('xpath=//*[@id="input-search"]').textContent();
    await expect(await page.locator('xpath=//*[@id="input-search"]')).toHaveValue("Shampoo");

    //Sort
    const sort=await page.locator('xpath=//*[@id="input-sort"]');
    await sort.selectOption({label:"Price (High > Low)"});

    //Add product to cart
    const cart=await page.locator('//*[@id="content"]/div[3]/div[1]/div/div/div[2]/div/button').click();
    await page.waitForTimeout(2000);
});
