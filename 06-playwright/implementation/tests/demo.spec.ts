import { test, expect } from '@playwright/test';
import path from 'path';

test.beforeEach(async ({ page, baseURL }) => {
  await page.goto(baseURL ?? '');
});

test('user can submit login form successfully', async ({ page }) => {
  await page.getByLabel('Email').fill('tester@example.com');
  await page.getByLabel('Password').fill('secret123');
  await page.getByLabel('Country').selectOption({ label: 'India' });
  await page.getByLabel('Remember me').check();
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByTestId('result-message')).toHaveText('Login successful');
  await expect(page).toHaveTitle(/Dashboard/);
});

test('user can upload a file', async ({ page }) => {
  const uploadFile = path.resolve(__dirname, '..', 'sample-upload.txt');

  await page.getByTestId('upload-input').setInputFiles(uploadFile);

  await expect(page.getByTestId('upload-result')).toHaveText('sample-upload.txt');
});

test('user can validate popup window and iframe content', async ({ page }) => {
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Open Help Window' }).click();
  const popup = await popupPromise;

  await expect(popup).toHaveTitle(/Help Page/);
  await expect(popup.getByText('Popup opened successfully.')).toBeVisible();

  const frame = page.frameLocator('#help-frame');
  await expect(frame.getByText('Frame content loaded')).toBeVisible();
});
