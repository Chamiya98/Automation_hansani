import { Page, Locator } from "@playwright/test";
import { parsePrice, sumPrices } from "../utils/price";

export class OverviewPage {
  readonly items: Locator;
  readonly itemPrices: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  constructor(readonly page: Page) {
    this.items = page.getByTestId("inventory-item");
    this.itemPrices = page.getByTestId("inventory-item-price");
    this.subtotalLabel = page.getByTestId("subtotal-label");
    this.taxLabel = page.getByTestId("tax-label");
    this.totalLabel = page.getByTestId("total-label");
    this.finishButton = page.getByTestId("finish");
  }

  /** Adds up the price of every item listed on the overview page. */
  async getItemsSum(): Promise<number> {
    // allTextContents() does not wait, so wait for the list to render first.
    await this.itemPrices.first().waitFor();
    return sumPrices(await this.itemPrices.allTextContents());
  }

  async getSubtotal(): Promise<number> {
    return parsePrice(await this.subtotalLabel.innerText());
  }

  async getTax(): Promise<number> {
    return parsePrice(await this.taxLabel.innerText());
  }

  async getTotal(): Promise<number> {
    return parsePrice(await this.totalLabel.innerText());
  }

  async clickFinish() {
    await this.finishButton.click();
  }
}
