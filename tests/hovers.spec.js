import { hoversData } from '../data/hovers.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Hovers', () => {
  test('should display the avatar caption on hover', async ({ hoversPage }) => {
    const { avatarIndex, captionText } = hoversData;

    await hoversPage.open();
    await expect(hoversPage.captionAt(avatarIndex)).toBeHidden();
    await hoversPage.avatarAt(avatarIndex).hover();
    await expect(hoversPage.captionNameAt(avatarIndex)).toHaveText(captionText);
    await expect(hoversPage.profileLinkAt(avatarIndex)).toBeVisible();
  });
});
