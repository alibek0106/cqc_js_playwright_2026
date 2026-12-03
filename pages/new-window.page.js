import { BasePage } from './base.page.js';

export class NewWindowPage extends BasePage {
  constructor(page) {
    super(page, '/windows/new');
    this.heading = page.getByRole('heading', { level: 3 });
  }

  async close() {
    await this.page.close();
  }
}
