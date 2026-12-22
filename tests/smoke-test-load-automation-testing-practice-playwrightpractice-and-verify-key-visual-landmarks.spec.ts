import { test, expect } from '@playwright/test';
import { AutomationTestingPracticePlaywrightpracticePage } from '../pages/p-playwrightpractice.page';

test.describe('Smoke Test: Load Automation Testing Practice: PlaywrightPractice and verify key visual landmarks', () => {
  let automationTestingPracticePlaywrightpracticePage: AutomationTestingPracticePlaywrightpracticePage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticePlaywrightpracticePage = new AutomationTestingPracticePlaywrightpracticePage(page);
    // Precondition: User has access to /p/playwrightpractice.html
    await automationTestingPracticePlaywrightpracticePage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/playwrightpractice.html
    await automationTestingPracticePlaywrightpracticePage.goto();

    // Assertion: Verify URL contains route /p/playwrightpractice.html
    await expect(page).toHaveURL(new RegExp('/p/playwrightpractice.html'));

    // Assertion: Verify main application container is visible
    await expect(page.locator('body')).toBeVisible();
  });
});
