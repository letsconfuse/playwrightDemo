import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('E2E Purchase Flow', () => {
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('User can complete a full purchase', async ({ page }) => {
        // 1. Add item to cart
        await inventoryPage.addItemToCart('Sauce Labs Backpack');

        // 2. Go to cart
        await inventoryPage.goToCart();

        // 3. Verify item in cart and proceed
        await cartPage.verifyItemInCart('Sauce Labs Backpack');
        await cartPage.proceedToCheckout();

        // 4. Fill checkout details
        await checkoutPage.fillShippingDetails('John', 'Doe', '12345');

        // 5. Finish order
        await checkoutPage.finishOrder();

        // 6. Verify success
        await checkoutPage.verifyOrderSuccess();

        // Optional: Visual check. (Commented out because pixels differ between OS versions. Text verification above is robust!)
        // await expect(page).toHaveScreenshot('purchase-success.png', { maxDiffPixelRatio: 0.1 });
    });
});
