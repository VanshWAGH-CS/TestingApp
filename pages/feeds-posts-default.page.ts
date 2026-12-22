import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for FeedsPostsDefaultPage
 * Encapsulates interactive locators, page actions, and assertions.
 */
export class FeedsPostsDefaultPage {
  readonly page: Page;
  readonly path: string = "/feeds/posts/default";

  // --- Locators ---
  // No static locators extracted

  constructor(page: Page) {
    this.page = page;
    // No locators initialized
  }

  /**
   * Navigates directly to this page's route and waits for network idle.
   */
  async goto() {
    await this.page.goto(this.path);
    await this.expectLoaded();
  }

  /**
   * Asserts that the page route is active and loaded.
   */
  async expectLoaded() {
    await expect(this.page).toHaveURL(new RegExp("/feeds/posts/default"));
  }

  /**
   * Waits for a specific locator to be visible.
   */
  async waitForElement(locator: Locator) {
    await expect(locator).toBeVisible();
  }
}
