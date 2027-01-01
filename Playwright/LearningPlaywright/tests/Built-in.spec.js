/*
Playwright built-in locators are smart ways to find elements like a real user sees them.
They are auto-waiting, strict, and accesiblility-based, so tests are stable and easy to maintain.

Main built-in locators:
getByRole() - elemnt ka role (button, textbox, link)
getByText() - visible text
getByLable() - form field ka label
getByPlaceholder() - input placeholder text
getByAltText() - Images ka alt text
getByTitle() - title/tooltip
getByTestId() - test-only attribute (last option)
*/

import{test, expect} from '@playwright/test';

test('Built-In Locators-SauceDemo', async({page})=>{
    //open sauce demo
    await page.goto('https://www.saucedemo.com/');

    //enter username
    await page.getByPlaceholder('Username').fill('standard_user');

    //enter password
    await page.getByPlaceholder('Password').fill('secret_sauce');

    //click on button
    await page.getByRole('button', {name:'Login'}).click();

    //Assertions
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();

    //getByRole() - add product sauce lab backpack to cart
    await (page.getByRole('button', {name:'Add to cart'})).first().click();

    //getByAltText - click on sauce lab backpack product to view desc
    await page.getByAltText('Sauce Labs Backpack').click();


})