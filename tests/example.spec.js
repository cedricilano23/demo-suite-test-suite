import { test, expect } from '@playwright/test';

test('Expect to go to the site', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  await expect(page).toHaveTitle("Automation Exercise");
});
