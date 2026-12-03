import { BasePage } from './base.page.js';

export class NestedFramesPage extends BasePage {
  constructor(page) {
    super(page, '/nested_frames');
    const topFrame = page.frameLocator('[name="frame-top"]');
    this.middleFrameBody = topFrame.frameLocator('[name="frame-middle"]').locator('body');
    this.bottomFrameBody = page.frameLocator('[name="frame-bottom"]').locator('body');
  }
}
