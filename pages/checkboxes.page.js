import { BasePage } from './base.page.js';

export class CheckboxesPage extends BasePage {
  constructor(page) {
    super(page, '/checkboxes');
    this.checkboxes = page.locator('#checkboxes input');
  }

  checkboxAt(index) {
    return this.checkboxes.nth(index);
  }

  async clickAll() {
    for (const checkbox of await this.checkboxes.all()) {
      await checkbox.click();
    }
  }
}
