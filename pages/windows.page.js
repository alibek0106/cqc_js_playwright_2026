import { BasePage } from './base.page.js';
import { NewWindowPage } from './new-window.page.js';

export class WindowsPage extends BasePage {
  constructor(page) {
    super(page, '/windows');
    this.newTabLink = page.getByRole('link', { name: 'Click Here' });
    this.heading = page.getByRole('heading', { level: 3 });
  }

  tabCount() {
    return this.page.context().pages().length;
  }

  async openNewTab() {
    const [newTab] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.newTabLink.click(),
    ]);
    return new NewWindowPage(newTab);
  }
}
