import { Page, Locator } from "@playwright/test";

export class CheckoutCompletePage {
  readonly completeHeader: Locator;
  readonly backHomeButton: Locator;

  constructor(readonly page: Page) {
    this.completeHeader = page.getByTestId("complete-header");
    this.backHomeButton = page.getByTestId("back-to-products");
  }
}
