import { test as base } from '@playwright/test';
import { AddRemoveElementsPage } from '../pages/add-remove-elements.page.js';
import { BrokenImagesPage } from '../pages/broken-images.page.js';
import { CheckboxesPage } from '../pages/checkboxes.page.js';
import { DragAndDropPage } from '../pages/drag-and-drop.page.js';
import { DropdownPage } from '../pages/dropdown.page.js';
import { DynamicControlsPage } from '../pages/dynamic-controls.page.js';
import { DynamicLoadingPage } from '../pages/dynamic-loading.page.js';
import { HomePage } from '../pages/home.page.js';
import { HoversPage } from '../pages/hovers.page.js';
import { JsAlertsPage } from '../pages/js-alerts.page.js';
import { KeyPressesPage } from '../pages/key-presses.page.js';
import { LoginPage } from '../pages/login.page.js';
import { NestedFramesPage } from '../pages/nested-frames.page.js';
import { SecurePage } from '../pages/secure.page.js';
import { TablesPage } from '../pages/tables.page.js';
import { UploadPage } from '../pages/upload.page.js';
import { WindowsPage } from '../pages/windows.page.js';

const pageFixture =
  (PageClass) =>
  async ({ page }, use) => {
    await use(new PageClass(page));
  };

export const test = base.extend({
  addRemoveElementsPage: pageFixture(AddRemoveElementsPage),
  brokenImagesPage: pageFixture(BrokenImagesPage),
  checkboxesPage: pageFixture(CheckboxesPage),
  dragAndDropPage: pageFixture(DragAndDropPage),
  dropdownPage: pageFixture(DropdownPage),
  dynamicControlsPage: pageFixture(DynamicControlsPage),
  dynamicLoadingPage: pageFixture(DynamicLoadingPage),
  homePage: pageFixture(HomePage),
  hoversPage: pageFixture(HoversPage),
  jsAlertsPage: pageFixture(JsAlertsPage),
  keyPressesPage: pageFixture(KeyPressesPage),
  loginPage: pageFixture(LoginPage),
  nestedFramesPage: pageFixture(NestedFramesPage),
  securePage: pageFixture(SecurePage),
  tablesPage: pageFixture(TablesPage),
  uploadPage: pageFixture(UploadPage),
  windowsPage: pageFixture(WindowsPage),
});

export { expect } from '@playwright/test';
