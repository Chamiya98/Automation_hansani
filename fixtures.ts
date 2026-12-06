import { test as base } from "@playwright/test";
import { LoginPage } from "./pages/LoginPage";
import { ProductPage } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutInformationPage } from "./pages/CheckoutInformationPage";
import { OverviewPage } from "./pages/OverviewPage";
import { CheckoutCompletePage } from "./pages/CheckoutCompletePage";

type Pages = {
  loginPage: LoginPage;
  productPage: ProductPage;
  cartPage: CartPage;
  checkoutInfoPage: CheckoutInformationPage;
  overviewPage: OverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

/**
 * Use this `test` instead of the one from @playwright/test.
 * Any page object listed in a test's parameters is created for you, e.g.
 *   test("...", async ({ productPage, cartPage }) => { ... });
 */
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  productPage: async ({ page }, use) => use(new ProductPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutInfoPage: async ({ page }, use) => use(new CheckoutInformationPage(page)),
  overviewPage: async ({ page }, use) => use(new OverviewPage(page)),
  checkoutCompletePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),
});

export { expect } from "@playwright/test";
