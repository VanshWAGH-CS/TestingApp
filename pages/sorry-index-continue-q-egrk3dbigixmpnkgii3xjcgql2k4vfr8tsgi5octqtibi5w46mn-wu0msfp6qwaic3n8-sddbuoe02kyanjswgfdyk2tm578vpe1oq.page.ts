import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for DefaultPage
 * Encapsulates interactive locators, page actions, and assertions.
 */
export class DefaultPage {
  readonly page: Page;
  readonly path: string = "/sorry/index?continue=http://testautomationpractice.blogspot.com/&q=EgRK3DBIGIXmpNkGIi3xjcgQL2k4VFR8TsGi5OctqtIBi5w46mN-Wu0msFp6qWaic3N8-sDdBUoE02kyAnJSWgFDYK2Tm578vpe1OQ";

  // --- Locators ---
  readonly input670dInput: Locator;
  readonly gRecaptchaResponseInput: Locator;
  readonly input3352Input: Locator;
  readonly whyDidThisHappen: Locator;
  readonly termsOfService: Locator;
  readonly learnMore: Locator;

  constructor(page: Page) {
    this.page = page;
    this.input670dInput = page.locator("page.locator(\"input[name=\"continue\"]\")");
    this.gRecaptchaResponseInput = page.locator("[data-test=\"g-recaptcha-response\"]");
    this.input3352Input = page.locator("page.locator(\"input[name=\"q\"]\")");
    this.whyDidThisHappen = page.getByRole("a" as any, { name: "Why did this happen?" });
    this.termsOfService = page.getByRole("a" as any, { name: "Terms of Service" });
    this.learnMore = page.getByRole("a" as any, { name: "Learn more" });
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
    await expect(this.page).toHaveURL(new RegExp("/sorry/index\\?continue=http://testautomationpractice\\.blogspot\\.com/&q=EgRK3DBIGIXmpNkGIi3xjcgQL2k4VFR8TsGi5OctqtIBi5w46mN-Wu0msFp6qWaic3N8-sDdBUoE02kyAnJSWgFDYK2Tm578vpe1OQ"));
  }

  /**
   * Waits for a specific locator to be visible.
   */
  async waitForElement(locator: Locator) {
    await expect(locator).toBeVisible();
  }

  /**
   * Fills an input field with the provided value.
   */
  async fillField(locator: Locator, value: string) {
    await locator.fill(value);
  }
}
