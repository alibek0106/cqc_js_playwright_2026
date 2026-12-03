import { brokenImagesData } from '../data/broken-images.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';
import { attachFullPageScreenshot } from '../utils/screenshot.util.js';

test.describe('Broken images', () => {
  test('should detect broken images and save a page screenshot', async ({
    brokenImagesPage,
    page,
  }, testInfo) => {
    await brokenImagesPage.open();
    await expect(brokenImagesPage.images).toHaveCount(brokenImagesData.totalImages);
    await expect
      .poll(() => brokenImagesPage.countImagesByState())
      .toEqual(brokenImagesData.imageCounts);
    await attachFullPageScreenshot(page, testInfo);
  });
});
