/**
 * TestPilot Playwright Authentication Setup
 * Project: testautomation
 * Executes prior to test suite to cache auth cookies and local storage
 */

import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate session', async ({ page }) => {
  const loginPath = process.env.LOGIN_URL || '/login';
  const username = process.env.TEST_USERNAME || 'standard_user';
  const password = process.env.TEST_PASSWORD || 'secret_sauce';

  await page.goto(loginPath);

  // Fill credentials if input fields exist
  const userInput = page.locator('input[type="text"], input[name*="user" i], [data-test="username"]').first();
  const passInput = page.locator('input[type="password"], input[name*="pass" i], [data-test="password"]').first();
  const submitBtn = page.locator('button[type="submit"], input[type="submit"], [data-test="login-button"]').first();

  if (await userInput.isVisible({ timeout: 5000 }).catch(() => false)) {
    await userInput.fill(username);
    await passInput.fill(password);
    await submitBtn.click();
    await page.waitForLoadState('networkidle');
  }

  // Save browser storage state to auth file for dependent projects
  await page.context().storageState({ path: authFile });
});
