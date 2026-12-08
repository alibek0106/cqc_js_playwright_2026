import { checkboxesData } from '../data/checkboxes.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

const expectCheckboxStates = async (checkboxesPage, states) => {
  await expect(checkboxesPage.checkboxes).toHaveCount(states.length);
  for (const [index, checked] of states.entries()) {
    await expect(checkboxesPage.checkboxAt(index)).toBeChecked({ checked });
  }
};

test.describe('Checkboxes', () => {
  test('should invert the state of every checkbox after clicking it', async ({
    checkboxesPage,
  }) => {
    const invertedStates = checkboxesData.initialStates.map((state) => !state);

    await checkboxesPage.open();
    await expectCheckboxStates(checkboxesPage, checkboxesData.initialStates);
    await checkboxesPage.clickAll();
    await expectCheckboxStates(checkboxesPage, invertedStates);
  });
});
