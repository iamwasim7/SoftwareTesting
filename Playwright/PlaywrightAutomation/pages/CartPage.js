
class Cart {
    constructor(page) {
        this.page = page;

        // Locators
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        this.cartItem = page.locator('[data-test="inventory-item"]');

        this.checkoutButton = page.locator('[data-test="checkout"]');

        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');

        this.continueToOverviewButton = page.locator('[data-test="continue"]');

        this.subtotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.totalPrice = page.locator('[data-test="total-label"]');

        this.finishButton = page.locator('[data-test="finish"]');
        this.completeHeader = page.locator('[data-test="complete-header"]');
    }

    async goToCart() {
        await this.cartLink.click();
    }

    async getAllCartNames() {
        return await this.itemNames.allTextContents();
    }

    getCartItem(productName) {
        return this.cartItem.filter({ hasText: productName });
    }

    async removeProduct(productName) {
        const item = this.getCartItem(productName);
        await item.getByRole('button', { name: 'Remove' }).click();
    }

    async getCartItemCount() {
        return await this.cartItem.count();
    }

    async clickOnCheckout() {
        await this.checkoutButton.click();
    }

    async fillInformation(firstName, lastName, postalCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async continueToOverview() {
        await this.continueToOverviewButton.click();
    }

    async getSubTotal() {
        const text = await this.subtotal.textContent();
        return parseFloat(text.replace('Item total: $', ''));
    }

    async getTax() {
        const text = await this.tax.textContent();
        return parseFloat(text.replace('Tax: $', ''));
    }

    async getTotal() {
        const text = await this.totalPrice.textContent();
        return parseFloat(text.replace('Total: $', ''));
    }

    async clickFinishButton() {
        await this.finishButton.click();
    }
}

module.exports = { Cart };
