import { test, expect } from '../../fixtures/baseTest';
import { LoginPage } from "../../pages/LoginPage";
import { InventoryPage } from "../../pages/InventoryPage";
import { CheckOutPage } from "../../pages/checkoutPage";

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('CheckOut with valid Information', async ({page}) => {
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckOutPage(page);

    await inventoryPage.addProductByIndex(0);

    await page.click('.shopping_cart_link');
    await page.click('#checkout');
    await checkoutPage.fillCheckoutInformation(
        'John', 'Doe', '5400'
    );

      await expect(page).toHaveURL(/checkout-step-two/);

});

test('Finish Order Successfully', async ({page}) => {
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckOutPage(page);

    await inventoryPage.addProductByIndex(0);

    await page.click('.shopping_cart_link');
    await page.click('#checkout');
    await checkoutPage.fillCheckoutInformation(
        'John', 'Doe', '5400'
    );
    await page.click('#finish');
    
    const successMessage = page.locator('.complete-header');
    await expect (successMessage).toHaveText('Thank you for your order!');

});