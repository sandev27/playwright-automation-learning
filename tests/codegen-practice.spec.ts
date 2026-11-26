import { test, expect } from '@playwright/test';

test('Verify delayed dialog using Codegen', async ({ page }) => {

  await page.goto('https://playground.bondaracademy.com/');

  await page.getByRole('link', { name: 'Modal & Overlays' }).click();

  await page.getByRole('link', { name: 'Dialog', exact: true }).click();

  await page.getByRole('button', {
    name: 'Open with delay 3 seconds'
  }).click();

  await expect(page.locator('nb-dialog-container'))
    .toContainText('Friendly reminder');

});