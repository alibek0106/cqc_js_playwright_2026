import { windowsData } from '../data/windows.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Multiple windows', () => {
  test('should open a new tab and return to the original one', async ({ windowsPage }) => {
    await windowsPage.open();
    const initialTabCount = windowsPage.tabCount();

    const newWindowPage = await windowsPage.openNewTab();
    expect(windowsPage.tabCount()).toBe(initialTabCount + 1);
    await expect(newWindowPage.page).toHaveURL(newWindowPage.path);
    await expect(newWindowPage.heading).toHaveText(windowsData.newTabHeading);

    await newWindowPage.close();
    expect(windowsPage.tabCount()).toBe(initialTabCount);
    await expect(windowsPage.heading).toHaveText(windowsData.originalTabHeading);
  });
});
