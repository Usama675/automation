import { Page } from "@playwright/test";

export class CartPage{
    constructor (private page : Page){}

  // 🔹 Get all cart items
  async getCartItems() {
    return this.page.locator('.cart_item');
  }

  // 🔹 Get total number of items in cart
  async getCartItemCount() {
    return await this.page.locator('.cart_item').count();
  }

  // 🔹 Get product names in cart
  async getCartItemNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  // 🔹 Remove item by index
  async removeItemByIndex(index: number) {
    await this.page.locator('button.cart_button').nth(index).click();
  }

  // 🔹 Check if cart is empty
  async isCartEmpty() {
    return (await this.getCartItemCount()) === 0;
  }
}
