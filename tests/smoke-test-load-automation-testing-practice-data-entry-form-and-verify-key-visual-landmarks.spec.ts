import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeDataEntryFormPage } from '../pages/2018-09-automation-form.page';

test.describe('Smoke Test: Load Automation Testing Practice: Data Entry Form and verify key visual landmarks', () => {
  let automationTestingPracticeDataEntryFormPage: AutomationTestingPracticeDataEntryFormPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeDataEntryFormPage = new AutomationTestingPracticeDataEntryFormPage(page);
    // Precondition: User has access to /2018/09/automation-form.html
    await automationTestingPracticeDataEntryFormPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /2018/09/automation-form.html
    await automationTestingPracticeDataEntryFormPage.goto();

    // Assertion: Verify URL contains route /2018/09/automation-form.html
    await expect(page).toHaveURL(new RegExp('/2018/09/automation-form.html'));

    // Assertion: Verify main application container is visible
    await expect(page.locator('body')).toBeVisible();
  });
});
