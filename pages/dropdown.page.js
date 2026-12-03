import { BasePage } from './base.page.js';

export class DropdownPage extends BasePage {
  constructor(page) {
    super(page, '/dropdown');
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = this.dropdown.locator('option:checked');
  }

  optionByName(name) {
    return this.dropdown.getByRole('option', { name });
  }
}
