const {test, expect} = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const {Inventory} = require('../pages/inventory');
const constant =require('../data/constants');
const constants = require('../data/constants');

let loginPage;
let inventory;

test.beforeEach( async({page}) =>{
    loginPage = new LoginPage(page);
    inventory = new Inventory(page);
    await loginPage.open();
});

test('cart badge updates when adding producs', async({page}) =>{
    inventory.addProductToCart(constant.text.sauceLabsBackPackText);
    inventory.addProductToCart(constant.text.sauceLabBikeLightText);
    const cartCount = await inventory.getCartCount;
    expect (cartCount).toBe(2);
});

test('products can be sorted by price low to high', async({page})=>{
    inventory.sortBy(constants.sortOptions.priceLowtoHigh);//It will click on sort option
    const prices = await inventory.getAllProductPrices();
    const sortedPrices = [...prices].sort((a,b) => a-b);
    expect(prices).toEqual(sortedPrices);

});