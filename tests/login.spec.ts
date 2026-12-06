import { test, expect } from "../fixtures";
import { getUser } from "../test-data";

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test("standard user can log in and sees the Products page", async ({ page, loginPage, productPage }) => {
    const user = getUser("standard");
    await loginPage.login(user.username, user.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(productPage.title).toHaveText("Products");
    await expect(productPage.cartLink).toBeVisible();
  });

  test("wrong credentials show an error", async ({ loginPage }) => {
    await loginPage.login("test_user", "wrong_password");

    await expect(loginPage.errorMessage).toHaveText(
      "Epic sadface: Username and password do not match any user in this service",
    );
  });

  test("locked out user cannot log in", async ({ loginPage }) => {
    const user = getUser("lockedOut");
    await loginPage.login(user.username, user.password);

    await expect(loginPage.errorMessage).toHaveText("Epic sadface: Sorry, this user has been locked out.");
  });

  test("empty username shows an error", async ({ loginPage }) => {
    await loginPage.login("", "any_password");

    await expect(loginPage.errorMessage).toHaveText("Epic sadface: Username is required");
  });

  test("empty password shows an error", async ({ loginPage }) => {
    await loginPage.login(getUser("standard").username, "");

    await expect(loginPage.errorMessage).toHaveText("Epic sadface: Password is required");
  });
});
