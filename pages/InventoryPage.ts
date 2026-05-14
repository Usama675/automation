import { Page } from "@playwright/test";

export class InventoryPage{
    constructor (private page : Page) {}


  async addProductByIndex(index : number) {
    await this.page.locator('button.btn_inventory').nth(index).click();
  }

  async getCartCount() {
    return await this.page.locator('.shopping_cart_container').textContent();
  }

}