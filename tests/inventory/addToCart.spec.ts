import { test, expect } from '../../fixtures/baseTest';
import { InventoryPage } from '../../pages/InventoryPage'
import { LoginPage } from '../../pages/LoginPage';

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('Add product to cart and verify badge', async ({ page }) => {

  const inventoryPage = new InventoryPage(page);

  await inventoryPage.addProductByIndex(0);
  await inventoryPage.addProductByIndex(1);

  const count = await inventoryPage.getCartCount();
  await expect(count).toBe('2');
});

