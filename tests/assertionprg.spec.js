import {test,expect} from "@playwright/test";

test.beforeEach(async ({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});
test("URL verify", async ({ page }) => {
  await expect(page).toHaveURL("https://register.rediff.com/register/register.php?FormName=user_details");
});

test("title verify", async ({ page }) => {
  await expect(page).toHaveTitle("Rediffmail Free Unlimited Storage");
});

test("checkbox ischecked", async ({ page }) => {
  await expect(page.getByRole("radio",{ name: "Male" , exact: true})).toBeChecked();
});

// test("Create my account button disable", async ({ page }) => {
//   await expect(page.locator("#Register")).toBeDisabled();
// });
test("Create my account button enable", async ({ page }) => {
  await expect(page.locator("#Register")).toBeEnabled();
});
test("field editable",async({page})=>{
  await expect(page.getByPlaceholder("Enter your full name")).toBeEditable();
  
});
test("logo visiblity",async({page})=>{
  await expect(page.getByTitle("Rediffmail")).toBeVisible();

});

// test.only → Runs only the selected test, and test.skip - Skips the selected test
//npx playwright test assertionprg.spec.js --headed --project=chromium

//nonretrying assertion

test("nonretrying assertion", async()=>{

  let ab="Welcome";
  expect(ab).toBe("Welcome");

  let falsevalue = null;
  expect(falsevalue).toBeFalsy();

  let Password="abcd";
  expect(Password).toBeTruthy();

  let nullvalue = null;
  expect(nullvalue).toBeNull();

  let msg = "account successfully created";
  expect(msg).toContain("created");


});
