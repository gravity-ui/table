import type {TestRunnerConfig} from '@storybook/test-runner';

type TestRunnerPage = Parameters<NonNullable<TestRunnerConfig['postVisit']>>[0];

export async function testColumnReordering(page: TestRunnerPage) {
    const scroll = page.locator('[data-qa="column-reordering-scroll"]');
    const headers = scroll.locator('thead th');
    const age = headers.filter({hasText: /^Age$/});
    const box = await age.boundingBox();

    if (!box) {
        throw new Error('The Age header must be visible');
    }

    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;

    // The pointer moves left, but scrolling right moves Age past the 40px threshold.
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 20, y, {steps: 5});
    await scroll.locator('th[data-dragging="true"]').waitFor();
    await page.mouse.wheel(100, 0);
    await page.waitForFunction(
        () => document.querySelector('[data-qa="column-reordering-scroll"]')?.scrollLeft === 100,
    );
    await page.mouse.move(x - 21, y);
    await page.mouse.up();

    expect(await headers.allTextContents()).toEqual([
        'Name',
        'Status',
        'Age',
        'Name and age',
        'Age and status',
    ]);
}
