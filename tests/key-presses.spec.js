import { keyPressesData } from '../data/key-presses.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Key presses', () => {
  test('should display the name of every pressed key', async ({ keyPressesPage }) => {
    await keyPressesPage.open();
    for (const { key, result } of keyPressesData.keys) {
      await keyPressesPage.input.press(key);
      await expect(keyPressesPage.result).toHaveText(result);
    }
  });
});
