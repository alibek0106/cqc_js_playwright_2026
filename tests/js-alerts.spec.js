import { jsAlertsData } from '../data/js-alerts.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('JavaScript alerts', () => {
  test.beforeEach(async ({ jsAlertsPage }) => {
    await jsAlertsPage.open();
  });

  test('should accept the alert', async ({ jsAlertsPage }) => {
    const dialogMessage = await jsAlertsPage.acceptAlert();
    expect(dialogMessage).toBe(jsAlertsData.alert.message);
    await expect(jsAlertsPage.result).toHaveText(jsAlertsData.alert.result);
  });

  test('should cancel the confirmation dialog', async ({ jsAlertsPage }) => {
    const dialogMessage = await jsAlertsPage.dismissConfirm();
    expect(dialogMessage).toBe(jsAlertsData.confirm.message);
    await expect(jsAlertsPage.result).toHaveText(jsAlertsData.confirm.result);
  });

  test('should submit text through the prompt dialog', async ({ jsAlertsPage }) => {
    const dialogMessage = await jsAlertsPage.submitPrompt(jsAlertsData.prompt.input);
    expect(dialogMessage).toBe(jsAlertsData.prompt.message);
    await expect(jsAlertsPage.result).toHaveText(jsAlertsData.prompt.result);
  });
});
