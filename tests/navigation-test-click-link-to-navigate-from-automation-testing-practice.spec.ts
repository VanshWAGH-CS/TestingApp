import { test, expect } from '@playwright/test';
import { AutomationTestingPracticePage } from "../pages/default.page";

test.describe("Navigation Test: Click link to navigate from Automation Testing Practice", () => {
  let automationTestingPracticePage: AutomationTestingPracticePage;
  test.beforeEach(async ({ page }) => {
    automationTestingPracticePage = new AutomationTestingPracticePage(page);
    // Precondition: User is on /
    await automationTestingPracticePage.goto();
  });
  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /
    await automationTestingPracticePage.goto();

    // Step 2: Click navigation link Home
    await page.getByRole("link", { name: "Home" }).click();
    // Assertion 1: Verify page body is rendered after navigation
    await expect(page.locator("body")).toBeVisible();
  });
});
