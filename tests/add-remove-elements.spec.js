import { addRemoveElementsData } from '../data/add-remove-elements.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Add/Remove Elements', () => {
  test('should add and delete the expected number of elements', async ({
    addRemoveElementsPage,
  }) => {
    const { elementsToAdd, elementsToDelete } = addRemoveElementsData;

    await addRemoveElementsPage.open();
    await addRemoveElementsPage.addElements(elementsToAdd);
    await expect(addRemoveElementsPage.deleteButtons).toHaveCount(elementsToAdd);
    await addRemoveElementsPage.deleteElements(elementsToDelete);
    await expect(addRemoveElementsPage.deleteButtons).toHaveCount(elementsToAdd - elementsToDelete);
  });
});
