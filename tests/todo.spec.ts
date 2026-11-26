import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.describe('TodoMVC - Task Management Workflow', () => {
  test('should add, complete, filter, and clear completed todos successfully', async ({ page }) => {
    const todoPage = new TodoPage(page);
    const todos = ['marketing', 'laundry', 'studying', 'shopping'];

    await test.step('Navigate to TodoMVC application', async () => {
      await todoPage.goto();
    });

    await test.step('Add multiple todo items to the list', async () => {
      await todoPage.addTodos(todos);
      await expect(todoPage.todoItems).toHaveCount(4);
      await expect(todoPage.todoItems).toHaveText(todos);
    });

    await test.step('Mark specific todos as completed', async () => {
      await todoPage.toggleTodo('marketing');
      await todoPage.toggleTodo('studying');
      await expect(page.getByText('2 items left')).toBeVisible();
    });

    await test.step('Verify filter tabs (Completed, Active, All)', async () => {
      await expect(todoPage.footerNav).toBeVisible();
      await expect(todoPage.footerNav).toContainText('AllActiveCompleted');

      await todoPage.selectFilter('Completed');
      await expect(todoPage.todoItems).toHaveCount(2);
      await expect(todoPage.todoItems).toHaveText(['marketing', 'studying']);

      await todoPage.selectFilter('Active');
      await expect(todoPage.todoItems).toHaveCount(2);
      await expect(todoPage.todoItems).toHaveText(['laundry', 'shopping']);

      await todoPage.selectFilter('All');
      await expect(todoPage.todoItems).toHaveCount(4);
    });

    await test.step('Clear completed todos and verify remaining items', async () => {
      await todoPage.clearCompleted();

      await todoPage.selectFilter('Completed');
      await expect(todoPage.todoItems).toHaveCount(0);

      await todoPage.selectFilter('Active');
      await expect(todoPage.todoItems).toHaveCount(2);
      await expect(todoPage.todoItems).toHaveText(['laundry', 'shopping']);
    });
  });
});