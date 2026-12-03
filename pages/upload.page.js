import { BasePage } from './base.page.js';

export class UploadPage extends BasePage {
  constructor(page) {
    super(page, '/upload');
    this.fileInput = page.locator('#file-upload');
    this.uploadButton = page.getByRole('button', { name: 'Upload' });
    this.successHeading = page.getByRole('heading', { level: 3 });
    this.uploadedFiles = page.locator('#uploaded-files');
  }

  async uploadFile(filePath) {
    await this.fileInput.setInputFiles(filePath);
    await this.uploadButton.click();
  }
}
