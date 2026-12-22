import { test, expect } from '@playwright/test';
import { FeedsPostsDefaultPage } from '../pages/feeds-posts-default.page';

test.describe('Smoke Test: Load Target Page and verify key visual landmarks', () => {
  let feedsPostsDefaultPage: FeedsPostsDefaultPage;

  test.beforeEach(async ({ page }) => {
    feedsPostsDefaultPage = new FeedsPostsDefaultPage(page);
    // Precondition: User has access to /feeds/posts/default
    await feedsPostsDefaultPage.goto();
  });

  test('should execute scenario successfully', async ({ page }) => {
    // Step 1: Navigate to /feeds/posts/default
    await feedsPostsDefaultPage.goto();

    // Assertion: Verify URL contains route /feeds/posts/default
    await expect(page).toHaveURL(new RegExp('/feeds/posts/default'));

    // Assertion: Verify main application container is visible
    await expect(page.locator('body')).toBeVisible();
  });
});
