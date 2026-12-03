import { dragAndDropData } from '../data/drag-and-drop.data.js';
import { expect, test } from '../fixtures/pages.fixture.js';

test.describe('Drag and drop', () => {
  test('should swap the columns after dragging the first onto the second', async ({
    dragAndDropPage,
  }) => {
    await dragAndDropPage.open();
    await dragAndDropPage.firstColumn.dragTo(dragAndDropPage.secondColumn);
    await expect(dragAndDropPage.firstColumnHeader).toHaveText(
      dragAndDropData.headersAfterDrag.first,
    );
    await expect(dragAndDropPage.secondColumnHeader).toHaveText(
      dragAndDropData.headersAfterDrag.second,
    );
  });
});
