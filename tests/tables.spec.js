import { tablesData } from '../data/tables.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Data tables', () => {
  test.beforeEach(async ({ tablesPage }) => {
    await tablesPage.open();
  });

  test('should display the expected data in the target row', async ({ tablesPage }) => {
    const { lastName, ...expectedCells } = tablesData.targetUser;

    for (const [column, value] of Object.entries(expectedCells)) {
      await expect(tablesPage.cellAt(lastName, column)).toHaveText(value);
    }
  });

  test('should sort the rows alphabetically by last name', async ({ tablesPage }) => {
    const { key, header, expectedOrder } = tablesData.sortedColumn;

    await tablesPage.headerByName(header).click();
    await expect(tablesPage.columnCells(key)).toHaveText(expectedOrder);
  });
});
