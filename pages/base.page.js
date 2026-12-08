export class BasePage {
  constructor(page, path) {
    this.page = page;
    this.path = path;
    this.flashMessage = page.locator('#flash');
  }

  async open() {
    await this.page.goto(this.path);
  }
}
