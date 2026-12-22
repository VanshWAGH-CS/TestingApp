import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeHiddenElementsAjaxPage } from '../pages/p-gui-elements-ajax-hidden.page';

test.describe('Navigation Test: Click link to navigate from Automation Testing Practice: Hidden Elements & AJAX', () => {
  let automationTestingPracticeHiddenElementsAjaxPage: AutomationTestingPracticeHiddenElementsAjaxPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeHiddenElementsAjaxPage = new AutomationTestingPracticeHiddenElementsAjaxPage(page);
    // Precondition: User is on /p/gui-elements-ajax-hidden.html
    await automationTestingPracticeHiddenElementsAjaxPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/gui-elements-ajax-hidden.html
    await automationTestingPracticeHiddenElementsAjaxPage.goto();

    // Step 2: Click navigation link Home
    await page.locator('page.getByRole("a", { name: "Home" })').click();

    // Assertion: Verify page body is rendered after navigation
    await expect(page.locator('body')).toBeVisible();
  });
});
