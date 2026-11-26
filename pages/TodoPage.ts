import { Page, Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly todoInput: Locator;
  readonly todoItems: Locator;
  readonly footerNav: Locator;
  readonly clearCompletedBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.todoInput = page.getByTestId('text-input');
    this.todoItems = page.getByTestId('todo-item');
    this.footerNav = page.getByTestId('footer-navigation');
    this.clearCompletedBtn = page.getByRole('button', { name: 'Clear completed' });
  }

  async goto() {
    await this.page.goto('https://todomvc.com/examples/react/dist/');
    await expect(this.todoInput).toBeVisible();
  }

  async addTodos(items: string[]) {
    for (const item of items) {
      await this.todoInput.fill(item);
      await this.todoInput.press('Enter');
    }
  }

  async toggleTodo(taskText: string) {
    await this.page
      .getByRole('listitem')
      .filter({ hasText: taskText })
      .getByTestId('todo-item-toggle')
      .check();
  }

  async selectFilter(filterName: 'All' | 'Active' | 'Completed') {
    await this.page.getByRole('link', { name: filterName }).click();
  }

  async clearCompleted() {
    await this.clearCompletedBtn.click();
  }
}