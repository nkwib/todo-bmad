import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

test('has no critical accessibility violations on main screen', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  const critical = results.violations.filter((v) => v.impact === 'critical');
  expect(critical).toEqual([]);
});
