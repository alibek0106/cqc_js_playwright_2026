import { BasePage } from './base.page.js';

export class DynamicControlsPage extends BasePage {
  constructor(page) {
    super(page, '/dynamic_controls');
    this.checkbox = page.locator('#checkbox');
    this.removeButton = page.getByRole('button', { name: 'Remove' });
    this.enableButton = page.getByRole('button', { name: 'Enable' });
    this.textInput = page.locator('#input-example input');
    this.message = page.locator('#message');
  }
}
