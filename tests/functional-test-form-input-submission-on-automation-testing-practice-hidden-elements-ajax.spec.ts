import { test, expect } from '@playwright/test';
import { AutomationTestingPracticeHiddenElementsAjaxPage } from '../pages/p-gui-elements-ajax-hidden.page';

test.describe('Functional Test: Form input submission on Automation Testing Practice: Hidden Elements & AJAX', () => {
  let automationTestingPracticeHiddenElementsAjaxPage: AutomationTestingPracticeHiddenElementsAjaxPage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticeHiddenElementsAjaxPage = new AutomationTestingPracticeHiddenElementsAjaxPage(page);
    // Precondition: User is on /p/gui-elements-ajax-hidden.html
    await automationTestingPracticeHiddenElementsAjaxPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/gui-elements-ajax-hidden.html
    await automationTestingPracticeHiddenElementsAjaxPage.goto();

    // Step 2: Fill input1 with test data
    await page.locator('page.getByTestId("input1")').fill('standard_user');

    // Step 3: Fill input2 with test data
    await page.locator('page.getByTestId("input2")').fill('standard_user');

    // Step 4: Fill checkbox1 with test data
    await page.locator('page.getByTestId("checkbox1")').fill('standard_user');

    // Step 5: Click Toggle Input Box 2
    await page.locator('page.getByTestId("toggleInput")').click();

    // Assertion: Verify page state remains intact after interaction
    await expect(page.locator('body')).toBeVisible();
  });
});
