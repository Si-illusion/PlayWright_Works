import { test, expect } from '@playwright/test';

// Runs before every test in this file to open the registration page
test.beforeEach(async ({ page }) => {
  await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");
});

test("Radio button", async ({ page }) => {

  // Locate the "Female" radio button using its associated label text
  let femaleradio = page.getByLabel("Female");

  // Check if the radio button is already selected (returns true or false)
  let femalecheck = await femaleradio.isChecked();

  // If the radio button is NOT selected, click/check it
  if (femalecheck == false) {   // Alternative syntax: if (!femalecheck)
    await femaleradio.check();  // Selects the radio button
  }

  // Pause execution for 2 seconds so you can visually see the selection in headed mode
  await page.waitForTimeout(2000);

  // Assertion: verify that the "Female" radio button is now selected
  await expect(femaleradio).toBeChecked();
});

// npx playwright test radiobutton.spec.js --headed --project=chromium
