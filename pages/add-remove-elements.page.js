import { BasePage } from './base.page.js';

export class AddRemoveElementsPage extends BasePage {
  constructor(page) {
    super(page, '/add_remove_elements/');
    this.addButton = page.getByRole('button', { name: 'Add Element' });
    this.deleteButtons = page.getByRole('button', { name: 'Delete' });
  }

  async addElements(count) {
    for (let i = 0; i < count; i += 1) {
      await this.addButton.click();
    }
  }

  async deleteElements(count) {
    for (let i = 0; i < count; i += 1) {
      await this.deleteButtons.first().click();
    }
  }
}
