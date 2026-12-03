import { BasePage } from './base.page.js';

export class DynamicLoadingPage extends BasePage {
  constructor(page) {
    super(page, '/dynamic_loading/1');
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.loadingIndicator = page.locator('#loading');
    this.finishMessage = page.locator('#finish');
  }
}
