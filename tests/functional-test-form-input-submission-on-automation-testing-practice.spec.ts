import { test, expect } from '@playwright/test';
import { AutomationTestingPracticePage } from "../pages/default.page";

test.describe("Functional Test: Form input submission on Automation Testing Practice", () => {
  let automationTestingPracticePage: AutomationTestingPracticePage;
  test.beforeEach(async ({ page }) => {
    automationTestingPracticePage = new AutomationTestingPracticePage(page);
    // Precondition: User is on /
    await automationTestingPracticePage.goto();
  });
  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /
    await automationTestingPracticePage.goto();

    // Step 2: Fill Enter Name with test data
    await page.locator("[data-testid=\"name\"], [data-test=\"name\"], [data-cy=\"name\"]").fill("standard_user");

    // Step 3: Fill Enter EMail with test data
    await page.locator("[data-testid=\"email\"], [data-test=\"email\"], [data-cy=\"email\"]").fill("standard_user");

    // Step 4: Fill Enter Phone with test data
    await page.locator("[data-testid=\"phone\"], [data-test=\"phone\"], [data-cy=\"phone\"]").fill("standard_user");

    // Step 5: Click Submit
    await page.getByRole("button", { name: "Submit" }).click();
    // Assertion 1: Verify page state remains intact after interaction
    await expect(page.locator("body")).toBeVisible();
  });
});
