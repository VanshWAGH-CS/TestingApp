import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeDownloadFilesPage } from '../pages/p-download-files_25.page';

test.describe('Smoke Test: Load Automation Testing Practice: Download Files and verify key visual landmarks', () => {
  let automationTestingPracticeDownloadFilesPage: AutomationTestingPracticeDownloadFilesPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeDownloadFilesPage = new AutomationTestingPracticeDownloadFilesPage(page);
    // Precondition: User has access to /p/download-files_25.html
    await automationTestingPracticeDownloadFilesPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/download-files_25.html
    await automationTestingPracticeDownloadFilesPage.goto();

    // Assertion: Verify URL contains route /p/download-files_25.html
    await expect(page).toHaveURL(new RegExp('/p/download-files_25.html'));

    // Assertion: Verify main application container is visible
    await expect(page.locator('body')).toBeVisible();
  });
});
