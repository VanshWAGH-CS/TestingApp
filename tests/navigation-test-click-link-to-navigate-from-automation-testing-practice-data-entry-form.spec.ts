import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeDataEntryFormPage } from '../pages/2018-09-automation-form.page';

test.describe('Navigation Test: Click link to navigate from Automation Testing Practice: Data Entry Form', () => {
  let automationTestingPracticeDataEntryFormPage: AutomationTestingPracticeDataEntryFormPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeDataEntryFormPage = new AutomationTestingPracticeDataEntryFormPage(page);
    // Precondition: User is on /2018/09/automation-form.html
    await automationTestingPracticeDataEntryFormPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /2018/09/automation-form.html
    await automationTestingPracticeDataEntryFormPage.goto();

    // Step 2: Click navigation link Home
    await page.locator('page.getByRole("a", { name: "Home" })').click();

    // Assertion: Verify page body is rendered after navigation
    await expect(page.locator('body')).toBeVisible();
  });
});
