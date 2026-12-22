import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeDownloadFilesPage } from '../pages/p-download-files_25.page';

test.describe('Navigation Test: Click link to navigate from Automation Testing Practice: Download Files', () => {
  let automationTestingPracticeDownloadFilesPage: AutomationTestingPracticeDownloadFilesPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeDownloadFilesPage = new AutomationTestingPracticeDownloadFilesPage(page);
    // Precondition: User is on /p/download-files_25.html
    await automationTestingPracticeDownloadFilesPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/download-files_25.html
    await automationTestingPracticeDownloadFilesPage.goto();

    // Step 2: Click navigation link Automation Testing Practice
    await page.locator('page.getByRole("a", { name: "Automation Testing Practice" })').click();

    // Assertion: Verify page body is rendered after navigation
    await expect(page.locator('body')).toBeVisible();
  });
});
