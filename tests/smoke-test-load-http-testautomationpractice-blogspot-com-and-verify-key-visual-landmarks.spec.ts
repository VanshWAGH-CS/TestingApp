import { test, expect } from '@playwright/test';
import { DefaultPage } from '../pages/sorry-index-continue-q-egrk3dbigixmpnkgii3xjcgql2k4vfr8tsgi5octqtibi5w46mn-wu0msfp6qwaic3n8-sddbuoe02kyanjswgfdyk2tm578vpe1oq.page';

test.describe('Smoke Test: Load http://testautomationpractice.blogspot.com/ and verify key visual landmarks', () => {
  let defaultPage: DefaultPage;

  test.beforeEach(async ({ page }) => {
    defaultPage = new DefaultPage(page);
    // Precondition: User has access to /sorry/index?continue=http://testautomationpractice.blogspot.com/&q=EgRK3DBIGIXmpNkGIi3xjcgQL2k4VFR8TsGi5OctqtIBi5w46mN-Wu0msFp6qWaic3N8-sDdBUoE02kyAnJSWgFDYK2Tm578vpe1OQ
    await defaultPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /sorry/index?continue=http://testautomationpractice.blogspot.com/&q=EgRK3DBIGIXmpNkGIi3xjcgQL2k4VFR8TsGi5OctqtIBi5w46mN-Wu0msFp6qWaic3N8-sDdBUoE02kyAnJSWgFDYK2Tm578vpe1OQ
    await defaultPage.goto();

    // Assertion: Verify URL contains route /sorry/index?continue=http://testautomationpractice.blogspot.com/&q=EgRK3DBIGIXmpNkGIi3xjcgQL2k4VFR8TsGi5OctqtIBi5w46mN-Wu0msFp6qWaic3N8-sDdBUoE02kyAnJSWgFDYK2Tm578vpe1OQ
    await expect(page).toHaveURL(new RegExp('/sorry/index?continue=http://testautomationpractice.blogspot.com/&q=EgRK3DBIGIXmpNkGIi3xjcgQL2k4VFR8TsGi5OctqtIBi5w46mN-Wu0msFp6qWaic3N8-sDdBUoE02kyAnJSWgFDYK2Tm578vpe1OQ'));

    // Assertion: Verify main application container is visible
    await expect(page.locator('body')).toBeVisible();
  });
});
