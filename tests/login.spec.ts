import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Functionality', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('Standard User Login', async ({ page }) => {
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('Locked Out User Login', async ({ page }) => {
        await loginPage.login('locked_out_user', 'secret_sauce');
        await expect(loginPage.errorMsg).toContainText('Sorry, this user has been locked out.');
    });
});
