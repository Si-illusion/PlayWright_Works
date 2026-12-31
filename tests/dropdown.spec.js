import { test, expect } from '@playwright/test';

// test.beforeEach -> runs before every test in this file
test.beforeEach(async ({ page }) => {
  await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});

test("dropdown", async ({ page }) => {
  // --- Select Day using dropdown value ---

  //let daydropdown = page.locator('select[class="day"]');   //locate dropdown using class name   we can use 'select
  let daydropdown = page.locator('.day');
  await daydropdown.selectOption("02");                      // select 2nd day by VALUE
  await page.waitForTimeout(2000);

  // --- Select Month using dropdown text(label) ---
  let monthdropdown = page.locator('select[class="middle month"]');
  await monthdropdown.selectOption({ label: "JUN" }); // select month by visible text
  await page.waitForTimeout(2000);

  // --- Select Year using dropdown index ---
  let yeardropdown = page.locator('xpath=/html/body/div[2]/div[2]/form/div/div[8]/select[3]');
  await yeardropdown.selectOption({ index: 2 });      // select by index (index starts from 0)
  await page.waitForTimeout(2000);

//to print the selected values
  const dayvalue = await daydropdown.inputValue();
  console.log("selected date= " + dayvalue);  // This will display the selected dropdown value in the console.
// To count total number of days in the day dropdown (count no of options in the drpdwn)
const dayoptions=await page.locator('xpath=/html/body/div[2]/div[2]/form/div/div[8]/select[1]/option'); //locate opt

//mthd 1
const daycount =await dayoptions.count();
console.log("daycount= " + daycount);

//mthd 2
await expect(dayoptions).toHaveCount(32); //assertion
});



//npx playwright test  dropdown.spec.js --headed --project=chromium

//selectOption - selects an item from a dropdown using value, label, or index.
//inputValue() -> gets the current value from a textbox or dropdown.