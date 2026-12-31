import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto("https://register.rediff.com/register/register.php?FormName=");
});

test("Copypaste", async ({ page }) => {
  const fullname = page.getByPlaceholder("Enter your full name"); 
  await fullname.fill("siva"); 

  await fullname.click(); // click inside the box

  await page.keyboard.press("Control+A"); // select all text
  await page.keyboard.press("Control+C"); // copy selected text

  await page.getByPlaceholder("Enter Rediffmail ID").click();
  await page.keyboard.press("Control+V"); // paste copied text

  await page.waitForTimeout(2000);
});





test("Selectlastword", async ({ page }) => {

  const fullname = page.getByPlaceholder("Enter your full name");
  await fullname.fill("Siva Sankar");
  await fullname.click();

  for (let i = 1; i <= 7; i++) { 
    await page.keyboard.press('Shift+ArrowLeft');
  }

  await page.keyboard.press('Control+C'); // copy selected word
  await page.keyboard.press('Backspace'); // delete selected word or do ctrl+X
  await page.keyboard.press('Tab'); // move to next box
  await page.keyboard.press('Control+V'); // paste copied word
  await page.waitForTimeout(2000); 
});



test.only("Selectfirstword", async ({ page }) => {

  const fullname = page.getByPlaceholder("Enter your full name");
  await fullname.fill("Siva Sankar");
  await fullname.click();

  await page.keyboard.down('Home'); // press home key to go to start
  await page.keyboard.up('Home'); // release home key
  // await page.keyboard.down('Shift'); // hold shift key

  for (let i = 1; i <= 4; i++) {
    await page.keyboard.press('Shift+ArrowRight'); // select 1 letter to the right
  }

  // await page.keyboard.up('Shift'); // release shift key
  await page.keyboard.press('Control+C'); // copy selected word
  await page.keyboard.press('Tab'); // move to next box
  await page.keyboard.press('Control+V'); // paste copied word
  await page.waitForTimeout(2000);
});




//--------- npx playwright test copypasteprg.spec.js --headed --project=chromium
