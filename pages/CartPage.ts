import { Page, Locator } from "@playwright/test";

export class CartPage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(readonly page: Page) {
    this.cartItems = page.getByTestId("inventory-item");
    this.checkoutButton = page.getByTestId("checkout");
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
