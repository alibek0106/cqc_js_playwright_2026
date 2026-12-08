import { BasePage } from './base.page.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page, '/');
    this.heading = page.getByRole('heading', { level: 1 });
    this.exampleLinks = page.locator('ul li a');
  }
}
