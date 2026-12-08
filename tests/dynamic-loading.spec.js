import { dynamicLoadingData } from '../data/dynamic-loading.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Dynamic loading', () => {
  test('should display the hidden element after loading finishes', async ({
    dynamicLoadingPage,
  }) => {
    await dynamicLoadingPage.open();
    await dynamicLoadingPage.startButton.click();
    await expect(dynamicLoadingPage.loadingIndicator).toBeVisible();
    await expect(dynamicLoadingPage.loadingIndicator).toBeHidden();
    await expect(dynamicLoadingPage.finishMessage).toHaveText(dynamicLoadingData.loadedText);
  });
});
