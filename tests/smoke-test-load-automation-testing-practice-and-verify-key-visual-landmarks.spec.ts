import { test, expect } from '@playwright/test';
import { AutomationTestingPracticePage } from '../pages/default.page';

test.describe('Smoke Test: Load Automation Testing Practice and verify key visual landmarks', () => {
  let automationTestingPracticePage: AutomationTestingPracticePage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticePage = new AutomationTestingPracticePage(page);
    // Precondition: User has access to /
    await automationTestingPracticePage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /
    await automationTestingPracticePage.goto();

    // Assertion: Verify URL contains route /
    await expect(page).toHaveURL(new RegExp('/'));

    // Assertion: Verify main application container is visible
    await expect(page.locator('body')).toBeVisible();
  });
});
