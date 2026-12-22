import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for AutomationTestingPracticePlaywrightpracticePage
 * Encapsulates interactive locators, page actions, and assertions.
 */
export class AutomationTestingPracticePlaywrightpracticePage {
  readonly page: Page;
  readonly path: string = "/p/playwrightpractice.html";

  // --- Locators ---
  readonly automationTestingPractice: Locator;
  readonly home: Locator;
  readonly udemyCourses: Locator;
  readonly onlineTrainings: Locator;
  readonly blog: Locator;
  readonly playwrightpractice: Locator;
  readonly primaryActionButton: Locator;
  readonly toggleButton: Locator;
  readonly divWithButtonRoleButton: Locator;
  readonly usernameInput: Locator;
  readonly profileName: Locator;
  readonly input801cInput: Locator;
  readonly home_1: Locator;
  readonly home_2: Locator;
  readonly products: Locator;
  readonly products_1: Locator;
  readonly contact: Locator;
  readonly contact_1: Locator;
  readonly link: Locator;
  readonly submitFormButton: Locator;
  readonly emailInput: Locator;
  readonly input3023Input: Locator;
  readonly inputBf66Input: Locator;
  readonly input4d39Input: Locator;
  readonly input6e58Input: Locator;
  readonly enterYourFullNameInput: Locator;
  readonly phoneNumberXxxXxxXxxxInput: Locator;
  readonly typeYourMessageHereInput: Locator;
  readonly profileEmail: Locator;
  readonly searchProductsInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.automationTestingPractice = page.getByRole("a" as any, { name: "Automation Testing Practice" });
    this.home = page.getByRole("a" as any, { name: "Home" });
    this.udemyCourses = page.getByRole("a" as any, { name: "Udemy Courses" });
    this.onlineTrainings = page.getByRole("a" as any, { name: "Online Trainings" });
    this.blog = page.getByRole("a" as any, { name: "Blog" });
    this.playwrightpractice = page.getByRole("a" as any, { name: "PlaywrightPractice" });
    this.primaryActionButton = page.getByRole("button" as any, { name: "Primary Action" });
    this.toggleButton = page.getByRole("button" as any, { name: "Toggle Button" });
    this.divWithButtonRoleButton = page.getByRole("button" as any, { name: "Div with button role" });
    this.usernameInput = page.locator("[data-test=\"username\"]");
    this.profileName = page.locator("[data-test=\"profile-name\"]");
    this.input801cInput = page.locator("page.locator(\"div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-center-outer:nth-of-type(1) > div.column-center-inner:nth-of-type(1) > div.main:nth-of-type(1) > div.widget:nth-of-type(1) > div.blog-posts:nth-of-type(1) > div.date-outer:nth-of-type(1) > div.date-posts:nth-of-type(1) > div.post-outer:nth-of-type(1) > div.post:nth-of-type(1) > div.post-body:nth-of-type(2) > section:nth-of-type(1) > div.grid:nth-of-type(1) > div:nth-of-type(2) > label:nth-of-type(2) > input:nth-of-type(1)\")");
    this.home_1 = page.getByRole("menuitem" as any, { name: "Home" });
    this.home_2 = page.getByRole("a" as any, { name: "Home" });
    this.products = page.getByRole("menuitem" as any, { name: "Products" });
    this.products_1 = page.getByRole("a" as any, { name: "Products" });
    this.contact = page.getByRole("menuitem" as any, { name: "Contact" });
    this.contact_1 = page.getByRole("a" as any, { name: "Contact" });
    this.link = page.getByRole("a" as any, { name: "link" });
    this.submitFormButton = page.getByRole("button" as any, { name: "Submit Form" });
    this.emailInput = page.locator("[data-test=\"email\"]");
    this.input3023Input = page.locator("page.locator(\"input[name=\"password\"]\")");
    this.inputBf66Input = page.locator("page.locator(\"div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-center-outer:nth-of-type(1) > div.column-center-inner:nth-of-type(1) > div.main:nth-of-type(1) > div.widget:nth-of-type(1) > div.blog-posts:nth-of-type(1) > div.date-outer:nth-of-type(1) > div.date-posts:nth-of-type(1) > div.post-outer:nth-of-type(1) > div.post:nth-of-type(1) > div.post-body:nth-of-type(2) > section:nth-of-type(3) > div.form-group:nth-of-type(3) > input:nth-of-type(1)\")");
    this.input4d39Input = page.locator("page.locator(\"input[name=\"shipping\"]\")");
    this.input6e58Input = page.locator("page.locator(\"input[name=\"shipping\"]\")");
    this.enterYourFullNameInput = page.getByRole("input" as any, { name: "Enter your full name" });
    this.phoneNumberXxxXxxXxxxInput = page.getByRole("input" as any, { name: "Phone number (xxx-xxx-xxxx)" });
    this.typeYourMessageHereInput = page.getByRole("textarea" as any, { name: "Type your message here..." });
    this.profileEmail = page.locator("[data-test=\"profile-email\"]");
    this.searchProductsInput = page.getByRole("input" as any, { name: "Search products..." });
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
    await expect(this.page).toHaveURL(new RegExp("/p/playwrightpractice\\.html"));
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
