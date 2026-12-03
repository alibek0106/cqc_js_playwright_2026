import { dynamicControlsData } from '../data/dynamic-controls.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Dynamic controls', () => {
  test.beforeEach(async ({ dynamicControlsPage }) => {
    await dynamicControlsPage.open();
  });

  test('should remove the checkbox', async ({ dynamicControlsPage }) => {
    await dynamicControlsPage.removeButton.click();
    await expect(dynamicControlsPage.checkbox).not.toBeAttached();
    await expect(dynamicControlsPage.message).toHaveText(
      dynamicControlsData.checkboxRemovedMessage,
    );
  });

  test('should enable the input field and accept text', async ({ dynamicControlsPage }) => {
    await dynamicControlsPage.enableButton.click();
    await expect(dynamicControlsPage.textInput).toBeEnabled();
    await expect(dynamicControlsPage.message).toHaveText(dynamicControlsData.inputEnabledMessage);
    await dynamicControlsPage.textInput.fill(dynamicControlsData.inputText);
    await expect(dynamicControlsPage.textInput).toHaveValue(dynamicControlsData.inputText);
  });
});
