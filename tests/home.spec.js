import { homeData } from '../data/home.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Welcome page', () => {
  test('should display the welcome content and a non-empty example list', async ({
    homePage,
    page,
  }) => {
    await homePage.open();
    await expect(page).toHaveTitle(homeData.title);
    await expect(homePage.heading).toContainText(homeData.headingText);
    await expect(homePage.exampleLinks).not.toHaveCount(0);
  });
});
