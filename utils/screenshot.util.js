export const attachFullPageScreenshot = async (page, testInfo) => {
  const name = `${testInfo.title.replaceAll(' ', '-')}.png`;
  const filePath = testInfo.outputPath(name);
  await page.screenshot({ path: filePath, fullPage: true });
  await testInfo.attach(name, { path: filePath, contentType: 'image/png' });
};
