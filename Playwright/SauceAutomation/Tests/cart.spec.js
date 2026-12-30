
const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/loginPage');
const { Inventory } = require('../pages/inventory');
const { Cart } = require('../pages/CartPage');

const users = require('../data/users');
const constant = require('../data/constants');

let loginPage;
let inventory;
let cart;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventory = new Inventory(page);
    cart = new Cart(page);

    await loginPage.open();

    await loginPage.Login(
        users.standardUser.username,
        users.standardUser.password
    );
});

// Test case 1: Verify added products appear in cart
test('added products appear correctly in cart', async ({ page }) => {

    await inventory.addProductToCart(constant.text.sauceLabsBackPackText);
    await inventory.addProductToCart(constant.text.sauceLabBikeLightText);

    await cart.goToCart();

    await expect(page).toHaveURL(constant.urls.cart);

    const itemNames = await cart.getAllCartNames();

    expect(itemNames).toEqual([
        constant.text.sauceLabsBackPackText,
        constant.text.sauceLabBikeLightText
    ]);
});

// Test case 2: Verify product can be removed from cart
test('product can be removed from the cart', async ({ page }) => {

    await inventory.addProductToCart(constant.text.sauceLabsBackPackText);
    await inventory.addProductToCart(constant.text.sauceLabBikeLightText);

    await cart.goToCart();

    await cart.removeProduct(constant.text.sauceLabsBackPackText);

    const count = await cart.getCartItemCount();

    expect(count).toBe(1);

    const remainingNames = await cart.getAllCartNames();

    expect(remainingNames).toEqual([
        constant.text.sauceLabBikeLightText
    ]);
});

// Test case 3: Verify user can complete checkout successfully
test('user can proceed through checkout with valid information', async ({ page }) => {

    await inventory.addProductToCart(constant.text.sauceLabsBackPackText);
    await inventory.addProductToCart(constant.text.sauceLabBikeLightText);

    await cart.goToCart();

    await cart.clickOnCheckout();

    await cart.fillInformation(
        constant.checkoutData.firstname,
        constant.checkoutData.lastName,
        constant.checkoutData.postalCode
    );

    await cart.continueToOverview();

    await expect(page).toHaveURL(constant.urls.checkout2url);

    const subtotal = await cart.getSubTotal();
    const tax = await cart.getTax();
    const total = await cart.getTotal();

    expect(total).toBeCloseTo(subtotal + tax, 2);

    await cart.clickFinishButton();

    await expect(page).toHaveURL(constant.urls.thankYouPageUrl);

    await expect(cart.completeHeader).toHaveText('Thank you for your order!');
});
