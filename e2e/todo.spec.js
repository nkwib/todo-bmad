import { test, expect } from '@playwright/test';

test('shows empty state initially', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('empty')).toBeVisible();
});

test('creates a todo', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Todo text').fill('Write docs');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('Write docs')).toBeVisible();
});

test('completes a todo', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Todo text').fill('Complete me');
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('checkbox', { name: 'Mark Complete me' }).click();
  await expect(page.locator('li.completed')).toContainText('Complete me');
});

test('deletes a todo', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Todo text').fill('Delete me');
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('button', { name: 'Delete Delete me' }).click();
  await expect(page.getByText('Delete me')).toHaveCount(0);
});

test('shows validation error for empty create', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByRole('alert')).toContainText('Please enter a task.');
});
