import { BasePage } from './base.page.js';

const COLUMN_INDEXES = { lastName: 0, firstName: 1, email: 2, due: 3 };

export class TablesPage extends BasePage {
  constructor(page) {
    super(page, '/tables');
    this.table = page.locator('#table1');
  }

  headerByName(name) {
    return this.table.getByRole('columnheader', { name });
  }

  rowByLastName(lastName) {
    return this.table.locator('tbody tr').filter({ hasText: lastName });
  }

  cellAt(lastName, columnName) {
    return this.rowByLastName(lastName).locator('td').nth(COLUMN_INDEXES[columnName]);
  }

  columnCells(columnName) {
    return this.table.locator(`tbody td:nth-child(${COLUMN_INDEXES[columnName] + 1})`);
  }
}
