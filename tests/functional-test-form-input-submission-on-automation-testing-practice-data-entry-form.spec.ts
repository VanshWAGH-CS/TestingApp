import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeDataEntryFormPage } from '../pages/2018-09-automation-form.page';

test.describe('Functional Test: Form input submission on Automation Testing Practice: Data Entry Form', () => {
  let automationTestingPracticeDataEntryFormPage: AutomationTestingPracticeDataEntryFormPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeDataEntryFormPage = new AutomationTestingPracticeDataEntryFormPage(page);
    // Precondition: User is on /2018/09/automation-form.html
    await automationTestingPracticeDataEntryFormPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /2018/09/automation-form.html
    await automationTestingPracticeDataEntryFormPage.goto();

    // Step 2: Fill sunday with test data
    await page.locator('page.getByTestId("sunday")').fill('standard_user');

    // Step 3: Fill monday with test data
    await page.locator('page.getByTestId("monday")').fill('standard_user');

    // Step 4: Fill tuesday with test data
    await page.locator('page.getByTestId("tuesday")').fill('standard_user');

    // Step 5: Click Submit
    await page.locator('page.getByRole("button", { name: "Submit" })').click();

    // Assertion: Verify page state remains intact after interaction
    await expect(page.locator('body')).toBeVisible();
  });
});
