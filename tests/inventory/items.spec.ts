import { test, expect } from '../../fixtures/baseTest';
import { LoginPage } from "../../pages/LoginPage";
import { InventoryPage } from "../../pages/InventoryPage";
import { CartPage } from "../../pages/CartPage";

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('Verify items in cart', async ({page}) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductByIndex(0);
    await inventoryPage.addProductByIndex(1);

    await page.click('.shopping_cart_link');

    const count = await cartPage.getCartItemCount();
    await expect (count).toBe (2);

    const item_name = await cartPage.getCartItemNames();
    await expect (item_name).toContain ('Sauce Labs Backpack');

    await cartPage.removeItemByIndex(0);

});
