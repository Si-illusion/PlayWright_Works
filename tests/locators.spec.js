import test from "@playwright/test";

test("locators", async({page}) =>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
    await page.getByRole("textbox",{name:"Enter your full name"}).fill("achu");
    await page.getByPlaceholder("Enter Rediffmail ID").fill("achu123");
    await page.getByLabel("Female").click();

    //for male------await page.getByLabel("Male",{exact:true}).click();

    await page.getByAltText("Rediffmail").click();
})