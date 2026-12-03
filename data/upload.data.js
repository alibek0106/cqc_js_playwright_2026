import path from 'node:path';
import { URL, fileURLToPath } from 'node:url';

const filePath = fileURLToPath(new URL('files/test_upload.txt', import.meta.url));

export const uploadData = {
  filePath,
  fileName: path.basename(filePath),
  successMessage: 'File Uploaded!',
};
