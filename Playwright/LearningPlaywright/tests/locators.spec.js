//Locating Web elements on the web page
/*
1) property(id, name, etc)
2) CSS
3) XPATH
*/

import {test, expect} from '@playwright/test';

test('Locators', async({page})=>{
    await page.goto('https://www.saucedemo.com/');

    //locate id web element & enter user id using HTML property
    await page.locator('id=user-name').fill('standard_user');

    //loacte password web element and fill password  using CSS 
    await page.locator('#password').fill('secret_sauce');

    //locate login and perform click action using XPATH
    await page.locator("//input[@id='login-button']").click();

    //verify successfull login 
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.title')).toHaveText('Products');

    
})