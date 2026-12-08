import { BasePage } from './base.page.js';

export class KeyPressesPage extends BasePage {
  constructor(page) {
    super(page, '/key_presses');
    this.input = page.locator('#target');
    this.result = page.locator('#result');
  }
}
