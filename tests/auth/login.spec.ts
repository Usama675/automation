import { test, expect } from '../../fixtures/baseTest';
import { LoginPage } from '../../pages/LoginPage';


test('Valid Login', async ({ page }) => {

// Create object of LoginPage (worker)
  const loginPage = new LoginPage(page);

  // Step 1: Open website
  await loginPage.goto();

  // Step 2: Perform login
  await loginPage.login('standard_user', 'secret_sauce');

  // Step 3: Verify result (ASSERTION)
  await expect(page).toHaveURL(/inventory/);

});

test('Invalid Login',async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrong_user', 'wrong_secret');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
});