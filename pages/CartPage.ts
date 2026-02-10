import { expect, type Locator, type Page } from '@playwright/test';

// Cart Page
export class CartPage {
    readonly page: Page;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator('#checkout');
    }

    async verifyItemInCart(itemName: string) {
        const item = this.page.locator('.inventory_item_name', { hasText: itemName });
        await expect(item).toBeVisible();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}

// Checkout Page
export class CheckoutPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly completeHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.completeHeader = page.locator('.complete-header');
    }

    async fillDetails(first: string, last: string, zip: string) {
        await this.firstNameInput.fill(first);
        await this.lastNameInput.fill(last);
        await this.postalCodeInput.fill(zip);
        await this.continueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async verifySuccess() {
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
    }
}
