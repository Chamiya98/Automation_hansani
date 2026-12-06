import { test, expect } from "../fixtures";
import { getUser, getProducts, getCustomer } from "../test-data";

test.describe("Checkout", () => {
  const items = getProducts("backpack", "bikeLight", "onesie");

  test.beforeEach(async ({ loginPage, productPage, cartPage }) => {
    const user = getUser("standard");
    await loginPage.goto();
    await loginPage.login(user.username, user.password);

    await productPage.addProductsToCart(items);
    await productPage.openCart();
    await cartPage.clickCheckout();
  });

  test("overview shows the correct item count, subtotal and total", async ({ checkoutInfoPage, overviewPage }) => {
    await checkoutInfoPage.enterCheckoutInformation(getCustomer("secondCustomer"));

    await expect(overviewPage.items).toHaveCount(items.length);

    const itemsSum = await overviewPage.getItemsSum();
    const subtotal = await overviewPage.getSubtotal();
    const tax = await overviewPage.getTax();
    const total = await overviewPage.getTotal();

    expect(subtotal).toBeCloseTo(itemsSum, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  test("user can complete an order", async ({ page, checkoutInfoPage, overviewPage, checkoutCompletePage }) => {
    await checkoutInfoPage.enterCheckoutInformation(getCustomer("validCustomer"));
    await overviewPage.clickFinish();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutCompletePage.completeHeader).toHaveText("Thank you for your order!");
  });

  test("first name is required", async ({ checkoutInfoPage }) => {
    await checkoutInfoPage.enterCheckoutInformation({ ...getCustomer("validCustomer"), firstName: "" });

    await expect(checkoutInfoPage.errorMessage).toHaveText("Error: First Name is required");
  });

  test("postal code is required", async ({ checkoutInfoPage }) => {
    await checkoutInfoPage.enterCheckoutInformation({ ...getCustomer("validCustomer"), postalCode: "" });

    await expect(checkoutInfoPage.errorMessage).toHaveText("Error: Postal Code is required");
  });
});
