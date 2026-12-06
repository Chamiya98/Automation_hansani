import { Page, Locator } from "@playwright/test";
import { parsePrice } from "../utils/price";

export type SortOption = "az" | "za" | "lohi" | "hilo";

export class ProductPage {
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  constructor(readonly page: Page) {
    this.title = page.getByTestId("title");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.cartLink = page.getByTestId("shopping-cart-link");
    this.sortDropdown = page.getByTestId("product-sort-container");
    this.productNames = page.getByTestId("inventory-item-name");
    this.productPrices = page.getByTestId("inventory-item-price");
  }

  /** The product card whose name exactly matches productName. */
  productCard(productName: string): Locator {
    return this.page
      .getByTestId("inventory-item")
      .filter({ has: this.page.getByText(productName, { exact: true }) });
  }

  async addProductToCart(productName: string) {
    await this.productCard(productName).getByRole("button", { name: "Add to cart" }).click();
  }

  async addProductsToCart(productNames: string[]) {
    for (const name of productNames) {
      await this.addProductToCart(name);
    }
  }

  async removeProductFromCart(productName: string) {
    await this.productCard(productName).getByRole("button", { name: "Remove" }).click();
  }

  async sortBy(option: SortOption) {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    await this.productNames.first().waitFor();
    return this.productNames.allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    await this.productPrices.first().waitFor();
    const texts = await this.productPrices.allTextContents();
    return texts.map(parsePrice);
  }

  async openCart() {
    await this.cartLink.click();
  }
}
