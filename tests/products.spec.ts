import { test, expect } from "../fixtures";
import { getUser, getProducts } from "../test-data";

test.describe("Products", () => {
  test.beforeEach(async ({ loginPage }) => {
    const user = getUser("standard");
    await loginPage.goto();
    await loginPage.login(user.username, user.password);
  });

  test("shows the Products page after login", async ({ productPage }) => {
    await expect(productPage.title).toHaveText("Products");
  });

  test("adding products updates the cart badge", async ({ productPage }) => {
    const items = getProducts("onesie", "fleeceJacket");

    await productPage.addProductsToCart(items);

    await expect(productPage.cartBadge).toHaveText(String(items.length));
  });

  test("removing a product updates the cart badge", async ({ productPage }) => {
    const [backpack, bikeLight] = getProducts("backpack", "bikeLight");

    await productPage.addProductsToCart([backpack, bikeLight]);
    await productPage.removeProductFromCart(backpack);
    await expect(productPage.cartBadge).toHaveText("1");

    await productPage.removeProductFromCart(bikeLight);
    await expect(productPage.cartBadge).toBeHidden();
  });

  test("added products appear in the cart", async ({ productPage, cartPage }) => {
    const items = getProducts("backpack", "boltTShirt");

    await productPage.addProductsToCart(items);
    await productPage.openCart();

    await expect(cartPage.cartItems).toHaveCount(items.length);
    for (const item of items) {
      await expect(cartPage.cartItems.filter({ hasText: item })).toBeVisible();
    }
  });

  test("sorting by price (low to high) orders the prices", async ({ productPage }) => {
    await productPage.sortBy("lohi");

    const prices = await productPage.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test("sorting by name (Z to A) orders the names", async ({ productPage }) => {
    await productPage.sortBy("za");

    const names = await productPage.getProductNames();
    expect(names).toEqual([...names].sort().reverse());
  });
});
