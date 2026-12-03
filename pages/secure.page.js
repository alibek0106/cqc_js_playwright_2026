import { BasePage } from './base.page.js';

export class SecurePage extends BasePage {
  constructor(page) {
    super(page, '/secure');
    this.logoutButton = page.getByRole('link', { name: 'Logout' });
  }
}
