import { dropdownData } from '../data/dropdown.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Dropdown', () => {
  test('should select an option by its visible text', async ({ dropdownPage }) => {
    const { optionLabel, optionValue, placeholderOption } = dropdownData;

    await dropdownPage.open();
    await dropdownPage.dropdown.selectOption({ label: optionLabel });
    await expect(dropdownPage.selectedOption).toHaveText(optionLabel);
    await expect(dropdownPage.dropdown).toHaveValue(optionValue);
    await expect(dropdownPage.optionByName(placeholderOption)).toBeDisabled();
  });
});
