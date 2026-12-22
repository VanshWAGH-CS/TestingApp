import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeHiddenElementsAjaxPage } from '../pages/p-gui-elements-ajax-hidden.page';

test.describe('Smoke Test: Load Automation Testing Practice: Hidden Elements & AJAX and verify key visual landmarks', () => {
  let automationTestingPracticeHiddenElementsAjaxPage: AutomationTestingPracticeHiddenElementsAjaxPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeHiddenElementsAjaxPage = new AutomationTestingPracticeHiddenElementsAjaxPage(page);
    // Precondition: User has access to /p/gui-elements-ajax-hidden.html
    await automationTestingPracticeHiddenElementsAjaxPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/gui-elements-ajax-hidden.html
    await automationTestingPracticeHiddenElementsAjaxPage.goto();

    // Assertion: Verify URL contains route /p/gui-elements-ajax-hidden.html
    await expect(page).toHaveURL(new RegExp('/p/gui-elements-ajax-hidden.html'));

    // Assertion: Verify main application container is visible
    await expect(page.locator('body')).toBeVisible();
  });
});
