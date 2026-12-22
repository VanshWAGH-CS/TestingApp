import { test, expect } from '@playwright/test';
import { AutomationTestingPracticePlaywrightpracticePage } from '../pages/p-playwrightpractice.page';

test.describe('Navigation Test: Click link to navigate from Automation Testing Practice: PlaywrightPractice', () => {
  let automationTestingPracticePlaywrightpracticePage: AutomationTestingPracticePlaywrightpracticePage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticePlaywrightpracticePage = new AutomationTestingPracticePlaywrightpracticePage(page);
    // Precondition: User is on /p/playwrightpractice.html
    await automationTestingPracticePlaywrightpracticePage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/playwrightpractice.html
    await automationTestingPracticePlaywrightpracticePage.goto();

    // Step 2: Click navigation link Automation Testing Practice
    await page.locator('page.getByRole("a", { name: "Automation Testing Practice" })').click();

    // Assertion: Verify page body is rendered after navigation
    await expect(page.locator('body')).toBeVisible();
  });
});
