import {test, expect} from '@playwright/test';

test('Locators', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    //Check the Swag Labs logo
    expect(page.locator('.login_logo')).toHaveText('Swag Labs');
    //Enter username
    await page.getByPlaceholder('Username').fill('standard_user');
    //Enter Password
    await page.getByPlaceholder('Password').fill('secret_sauce');
    //click on Enter Button
    await page.locator('.submit-button.btn_action').click();

    //Verifying the successfull login
    expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.title')).toHaveText('Products');


/////////////////////LOCATING MULTIPLE ELEMENTS(1ST APPROACH)//////////////////////////////////////////////////////
    //Find list of all products
/*    const productsNames = await page.$$('.inventory_item_name');

    //Count products and print 
    console.log('Total numbers of products:', productsNames.length);

    //Loop through each element and print the product names
    for (const product of productsNames){
        const name = await product.textContent(); //each element is an elementhandle
        //textcontent() is an async func, that quaries the elemnt in the browser, so you must await it
        console.log(name);
    }
*/
/////////////////////LOCATING MULTIPLE ELEMENTS(2ND APPROACH)//////////////////////////////////////////////////////
////////////////////THIS APPROACH IS CONSIDER GOOD////////////////////////////////////////////////////////////////
    //Locate product names
    const productsNames = page.locator('.inventory_item_name');

    //get total count
    const count = await productsNames.count();
    console.log('Total products:', count);

    //print each product name
    for (let i = 0; i < count; i++) {
        const name = await productsNames.nth(i).textContent();
        
    }
});