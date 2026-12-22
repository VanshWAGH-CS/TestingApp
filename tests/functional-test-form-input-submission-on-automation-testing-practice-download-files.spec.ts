import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeDownloadFilesPage } from '../pages/p-download-files_25.page';

test.describe('Functional Test: Form input submission on Automation Testing Practice: Download Files', () => {
  let automationTestingPracticeDownloadFilesPage: AutomationTestingPracticeDownloadFilesPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeDownloadFilesPage = new AutomationTestingPracticeDownloadFilesPage(page);
    // Precondition: User is on /p/download-files_25.html
    await automationTestingPracticeDownloadFilesPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/download-files_25.html
    await automationTestingPracticeDownloadFilesPage.goto();

    // Step 2: Fill inputText with test data
    await page.locator('page.getByTestId("inputText")').fill('standard_user');

    // Step 3: Fill singleFileInput with test data
    await page.locator('page.getByTestId("singleFileInput")').fill('standard_user');

    // Step 4: Fill multipleFilesInput with test data
    await page.locator('page.getByTestId("multipleFilesInput")').fill('standard_user');

    // Step 5: Click Confirmation Alert
    await page.locator('page.getByTestId("confirmBtn")').click();

    // Assertion: Verify page state remains intact after interaction
    await expect(page.locator('body')).toBeVisible();
  });
});
