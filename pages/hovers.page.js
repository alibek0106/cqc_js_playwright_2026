import { BasePage } from './base.page.js';

export class HoversPage extends BasePage {
  constructor(page) {
    super(page, '/hovers');
    this.avatars = page.locator('.figure');
  }

  avatarAt(index) {
    return this.avatars.nth(index);
  }

  captionAt(index) {
    return this.avatarAt(index).locator('.figcaption');
  }

  captionNameAt(index) {
    return this.captionAt(index).getByRole('heading');
  }

  profileLinkAt(index) {
    return this.captionAt(index).getByRole('link');
  }
}
