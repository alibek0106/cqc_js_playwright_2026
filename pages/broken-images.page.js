import { BasePage } from './base.page.js';

export class BrokenImagesPage extends BasePage {
  constructor(page) {
    super(page, '/broken_images');
    this.images = page.locator('.example img');
  }

  async countImagesByState() {
    return this.images.evaluateAll((images) => ({
      broken: images.filter((image) => image.naturalWidth === 0).length,
      valid: images.filter((image) => image.naturalWidth > 0).length,
    }));
  }
}
