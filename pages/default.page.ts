import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for AutomationTestingPracticePage
 * Encapsulates interactive locators, page actions, and assertions.
 */
export class AutomationTestingPracticePage {
  readonly page: Page;
  readonly path: string = "/";

  // --- Locators ---
  readonly home: Locator;
  readonly udemyCourses: Locator;
  readonly onlineTrainings: Locator;
  readonly blog: Locator;
  readonly playwrightpractice: Locator;
  readonly dataEntryForm: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly textareaInput: Locator;
  readonly maleInput: Locator;
  readonly femaleInput: Locator;
  readonly sundayInput: Locator;
  readonly mondayInput: Locator;
  readonly tuesdayInput: Locator;
  readonly wednesdayInput: Locator;
  readonly thursdayInput: Locator;
  readonly fridayInput: Locator;
  readonly saturdayInput: Locator;
  readonly country: Locator;
  readonly colors: Locator;
  readonly apple: Locator;
  readonly animals: Locator;
  readonly datepickerInput: Locator;
  readonly txtdateInput: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  readonly submitButton: Locator;
  readonly home_1: Locator;
  readonly postsAtom: Locator;

  constructor(page: Page) {
    this.page = page;
    this.home = page.getByRole("link" as any, { name: "Home" });
    this.udemyCourses = page.getByRole("link" as any, { name: "Udemy Courses" });
    this.onlineTrainings = page.getByRole("link" as any, { name: "Online Trainings" });
    this.blog = page.getByRole("link" as any, { name: "Blog" });
    this.playwrightpractice = page.getByRole("link" as any, { name: "PlaywrightPractice" });
    this.dataEntryForm = page.getByRole("link" as any, { name: "Data Entry Form" });
    this.nameInput = page.locator("[data-test=\"name\"]");
    this.emailInput = page.locator("[data-test=\"email\"]");
    this.phoneInput = page.locator("[data-test=\"phone\"]");
    this.textareaInput = page.locator("[data-test=\"textarea\"]");
    this.maleInput = page.locator("[data-test=\"male\"]");
    this.femaleInput = page.locator("[data-test=\"female\"]");
    this.sundayInput = page.locator("[data-test=\"sunday\"]");
    this.mondayInput = page.locator("[data-test=\"monday\"]");
    this.tuesdayInput = page.locator("[data-test=\"tuesday\"]");
    this.wednesdayInput = page.locator("[data-test=\"wednesday\"]");
    this.thursdayInput = page.locator("[data-test=\"thursday\"]");
    this.fridayInput = page.locator("[data-test=\"friday\"]");
    this.saturdayInput = page.locator("[data-test=\"saturday\"]");
    this.country = page.locator("[data-test=\"country\"]");
    this.colors = page.locator("[data-test=\"colors\"]");
    this.apple = page.locator("[data-test=\"apple\"]");
    this.animals = page.locator("[data-test=\"animals\"]");
    this.datepickerInput = page.locator("[data-test=\"datepicker\"]");
    this.txtdateInput = page.locator("[data-test=\"txtDate\"]");
    this.startDateInput = page.locator("[data-test=\"start-date\"]");
    this.endDateInput = page.locator("[data-test=\"end-date\"]");
    this.submitButton = page.getByRole("button" as any, { name: "Submit" });
    this.home_1 = page.getByRole("link" as any, { name: "Home" });
    this.postsAtom = page.getByRole("link" as any, { name: "Posts (Atom)" });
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
    await expect(this.page).toHaveURL(new RegExp("/"));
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
