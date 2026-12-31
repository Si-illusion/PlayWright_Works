import {test,expect} from "@playwright/test";
import testdata from '../Utils/testdata.json';
test.describe("Login Test", function(){
    for(let data of testdata){
        test(`Swag Login ${data.email}`,async({page})=>{
            await page.goto("https://saucedemo.com"); // open saucedemo website
            await page.getByPlaceholder("Username").fill(data.email); // type username from json data
            await page.getByPlaceholder("Password").fill(data.pass); // type password from json data
            await page.locator("#login-button").click(); // click login button
        })
    }
})

//------------- npx playwright test datadriven.spec.js --headed --project=chromium