import { BasePage } from './base.page.js';

export class JsAlertsPage extends BasePage {
  constructor(page) {
    super(page, '/javascript_alerts');
    this.alertButton = page.getByRole('button', { name: 'Click for JS Alert' });
    this.confirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
    this.promptButton = page.getByRole('button', { name: 'Click for JS Prompt' });
    this.result = page.locator('#result');
  }

  async acceptAlert() {
    return this.#handleDialog(this.alertButton, (dialog) => dialog.accept());
  }

  async dismissConfirm() {
    return this.#handleDialog(this.confirmButton, (dialog) => dialog.dismiss());
  }

  async submitPrompt(text) {
    return this.#handleDialog(this.promptButton, (dialog) => dialog.accept(text));
  }

  async #handleDialog(trigger, handle) {
    const messagePromise = this.page.waitForEvent('dialog').then(async (dialog) => {
      const message = dialog.message();
      await handle(dialog);
      return message;
    });
    await trigger.click();
    return messagePromise;
  }
}
