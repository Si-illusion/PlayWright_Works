import test from "@playwright/test";

test('Sample Test',async()=>{
    console.log("Sample Test");
})

//npx playwright test -------to run all test
//npx playwright test sample.spec.js ------to run single test
//npx playwright test sampletest.spec.js --headed --project=chromium---------to run in chrome browser