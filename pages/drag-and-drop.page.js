import { BasePage } from './base.page.js';

export class DragAndDropPage extends BasePage {
  constructor(page) {
    super(page, '/drag_and_drop');
    this.firstColumn = page.locator('#column-a');
    this.secondColumn = page.locator('#column-b');
    this.firstColumnHeader = this.firstColumn.locator('header');
    this.secondColumnHeader = this.secondColumn.locator('header');
  }
}
