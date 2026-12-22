import { test, expect } from '@playwright/test';
import { AutomationTestingPracticePlaywrightpracticePage } from '../pages/p-playwrightpractice.page';

test.describe('Functional Test: Form input submission on Automation Testing Practice: PlaywrightPractice', () => {
  let automationTestingPracticePlaywrightpracticePage: AutomationTestingPracticePlaywrightpracticePage;

  test.beforeEach(async ({ page }) => {
    automationTestingPracticePlaywrightpracticePage = new AutomationTestingPracticePlaywrightpracticePage(page);
    // Precondition: User is on /p/playwrightpractice.html
    await automationTestingPracticePlaywrightpracticePage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /p/playwrightpractice.html
    await automationTestingPracticePlaywrightpracticePage.goto();

    // Step 2: Fill username with test data
    await page.locator('page.getByTestId("username")').fill('standard_user');

    // Step 3: Fill checkbox with test data
    await page.locator('page.locator("div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-center-outer:nth-of-type(1) > div.column-center-inner:nth-of-type(1) > div.main:nth-of-type(1) > div.widget:nth-of-type(1) > div.blog-posts:nth-of-type(1) > div.date-outer:nth-of-type(1) > div.date-posts:nth-of-type(1) > div.post-outer:nth-of-type(1) > div.post:nth-of-type(1) > div.post-body:nth-of-type(2) > section:nth-of-type(1) > div.grid:nth-of-type(1) > div:nth-of-type(2) > label:nth-of-type(2) > input:nth-of-type(1)")').fill('standard_user');

    // Step 4: Fill email with test data
    await page.locator('page.getByTestId("email")').fill('standard_user');

    // Step 5: Click Primary Action
    await page.locator('page.getByRole("button", { name: "Primary Action" })').click();

    // Assertion: Verify page state remains intact after interaction
    await expect(page.locator('body')).toBeVisible();
  });
});
