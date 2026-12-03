import { uploadData } from '../data/upload.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('File upload', () => {
  test('should upload a local file', async ({ uploadPage }) => {
    await uploadPage.open();
    await uploadPage.uploadFile(uploadData.filePath);
    await expect(uploadPage.successHeading).toHaveText(uploadData.successMessage);
    await expect(uploadPage.uploadedFiles).toHaveText(uploadData.fileName);
  });
});
