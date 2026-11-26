import { test, expect } from '@playwright/test';

test.describe('TodoMVC - Task Management Workflow', () => {
  
  test('should add, complete, filter, and clear completed todos successfully', async ({ page }) => {
    const todos = ['marketing', 'laundry', 'studying', 'shopping'];
    const todoInput = page.getByTestId('text-input');
    const todoItems = page.getByTestId('todo-item');

    await test.step('Navigate to TodoMVC application', async () => {
      await page.goto('https://todomvc.com/examples/react/dist/');
      await expect(todoInput).toBeVisible();
    });

    await test.step('Add multiple todo items to the list', async () => {
      for (const item of todos) {
        await todoInput.fill(item);
        await todoInput.press('Enter');
      }
      await expect(todoItems).toHaveCount(4);
      await expect(todoItems).toHaveText(todos);
    });

    await test.step('Mark specific todos as completed', async () => {
      await page.getByRole('listitem').filter({ hasText: 'marketing' }).getByTestId('todo-item-toggle').check();
      await page.getByRole('listitem').filter({ hasText: 'studying' }).getByTestId('todo-item-toggle').check();

      // Verify remaining active items count in footer
      await expect(page.locator('.todo-count')).toContainText('2 items left');
    });

    await test.step('Verify filter tabs (Completed, Active, All)', async () => {
      const footerNav = page.getByTestId('footer-navigation');
      await expect(footerNav).toBeVisible();
      await expect(footerNav).toContainText('AllActiveCompleted');

      // Filter by Completed
      await page.getByRole('link', { name: 'Completed' }).click();
      await expect(todoItems).toHaveCount(2);
      await expect(todoItems).toHaveText(['marketing', 'studying']);

      // Filter by Active
      await page.getByRole('link', { name: 'Active' }).click();
      await expect(todoItems).toHaveCount(2);
      await expect(todoItems).toHaveText(['laundry', 'shopping']);

      // Reset filter to All
      await page.getByRole('link', { name: 'All' }).click();
      await expect(todoItems).toHaveCount(4);
    });

    await test.step('Clear completed todos and verify remaining items', async () => {
      await page.getByRole('button', { name: 'Clear completed' }).click();

      // Verify Completed tab is now empty
      await page.getByRole('link', { name: 'Completed' }).click();
      await expect(todoItems).toHaveCount(0);

      // Verify Active tab still holds the 2 uncompleted tasks
      await page.getByRole('link', { name: 'Active' }).click();
      await expect(todoItems).toHaveCount(2);
      await expect(todoItems).toHaveText(['laundry', 'shopping']);
    });
  });

}); 