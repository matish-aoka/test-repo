// @ts-check
const { randomUUID } = require('crypto');
const { test: base, expect } = require('@playwright/test');

const TODO_ITEMS = [
  'buy some cheese',
  'feed the cat',
  'book a doctors appointment'
];

const test = base.extend({
  todoName: async ({ request }, use) => {
    const todoName = `${TODO_ITEMS[0]} ${randomUUID()}`;
    await use(todoName);
    const response = await request.get('/api/remove', { params: { todo: todoName } });
    expect(response.ok()).toBeTruthy();
  }
});

test.beforeEach(async ({ page }) => {
  await Promise.all([
    page.waitForResponse(response => new URL(response.url()).pathname === '/api/list' && response.ok()),
    page.goto('/')
  ]);
  await expect(page.getByPlaceholder('Enter your exciting TODO item!')).toBeVisible();
});

test('add a todo item', async ({ page, todoName }) => {
  const todoInput = page.getByPlaceholder('Enter your exciting TODO item!');
  await todoInput.fill(todoName);
  await todoInput.press('Enter');
  await expect(page.getByRole('link', { name: todoName, exact: true })).toBeVisible();
});

test('complete a todo item', async ({ page, todoName }) => {
  const todoInput = page.getByPlaceholder('Enter your exciting TODO item!');
  await todoInput.fill(todoName);
  await todoInput.press('Enter');

  const todo = page.getByRole('link', { name: todoName, exact: true });
  await expect(todo).toBeVisible();
  await todo.click();
  await expect(todo).toBeHidden();
});
