import { loginData } from '../data/login.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Form authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('should reject login with an invalid password', async ({ loginPage, page }) => {
    await loginPage.logIn(loginData.userWithInvalidPassword);
    await expect(page).toHaveURL(loginPage.path);
    await expect(loginPage.flashMessage).toContainText(loginData.messages.invalidPassword);
    await expect(loginPage.flashMessage).toHaveClass(loginData.flashClasses.error);
  });

  test('should log in with valid credentials', async ({ loginPage, securePage, page }) => {
    await loginPage.logIn(loginData.validUser);
    await expect(page).toHaveURL(securePage.path);
    await expect(securePage.flashMessage).toContainText(loginData.messages.loginSuccess);
    await expect(securePage.flashMessage).toHaveClass(loginData.flashClasses.success);
    await expect(securePage.logoutButton).toBeVisible();
  });

  test('should log out from the secure area', async ({ loginPage, securePage, page }) => {
    await loginPage.logIn(loginData.validUser);
    await securePage.logoutButton.click();
    await expect(page).toHaveURL(loginPage.path);
    await expect(loginPage.flashMessage).toContainText(loginData.messages.logoutSuccess);
    await expect(loginPage.flashMessage).toHaveClass(loginData.flashClasses.success);
  });
});
