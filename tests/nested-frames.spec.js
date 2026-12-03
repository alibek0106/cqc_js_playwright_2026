import { nestedFramesData } from '../data/nested-frames.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Nested frames', () => {
  test('should display the expected text in the middle and bottom frames', async ({
    nestedFramesPage,
  }) => {
    await nestedFramesPage.open();
    await expect(nestedFramesPage.middleFrameBody).toHaveText(nestedFramesData.middleFrameText);
    await expect(nestedFramesPage.bottomFrameBody).toHaveText(nestedFramesData.bottomFrameText);
  });
});
