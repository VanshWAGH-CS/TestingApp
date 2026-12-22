import { test, expect } from '@playwright/test';
import { DefaultPage } from '../pages/sorry-index-continue-q-egrk3dbigixmpnkgii3xjcgql2k4vfr8tsgi5octqtibi5w46mn-wu0msfp6qwaic3n8-sddbuoe02kyanjswgfdyk2tm578vpe1oq.page';

test.describe('Navigation Test: Click link to navigate from http://testautomationpractice.blogspot.com/', () => {
  let defaultPage: DefaultPage;

  test.beforeEach(async ({ page }) => {
    defaultPage = new DefaultPage(page);
    // Precondition: User is on /sorry/index?continue=http://testautomationpractice.blogspot.com/&q=EgRK3DBIGIXmpNkGIi3xjcgQL2k4VFR8TsGi5OctqtIBi5w46mN-Wu0msFp6qWaic3N8-sDdBUoE02kyAnJSWgFDYK2Tm578vpe1OQ
    await defaultPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /sorry/index?continue=http://testautomationpractice.blogspot.com/&q=EgRK3DBIGIXmpNkGIi3xjcgQL2k4VFR8TsGi5OctqtIBi5w46mN-Wu0msFp6qWaic3N8-sDdBUoE02kyAnJSWgFDYK2Tm578vpe1OQ
    await defaultPage.goto();

    // Step 2: Click navigation link Why did this happen?
    await page.locator('page.getByRole("a", { name: "Why did this happen?" })').click();

    // Assertion: Verify page body is rendered after navigation
    await expect(page.locator('body')).toBeVisible();
  });
});
