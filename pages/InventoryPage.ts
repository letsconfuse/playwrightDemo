import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly inventoryItems: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryItems = page.locator('.inventory_item');
        this.cartLink = page.locator('.shopping_cart_link');
    }

    async addItemToCart(itemName: string) {
        // Generate data-test attribute dynamically (e.g. "Sauce Labs Backpack" -> "add-to-cart-sauce-labs-backpack")
        const testId = `add-to-cart-${itemName.toLowerCase().replace(/ /g, '-')}`;
        await this.page.locator(`[data-test="${testId}"]`).click();
    }

    async goToCart() {
        await this.cartLink.click();
    }
}
