import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for AutomationTestingPracticeDataEntryFormPage
 * Encapsulates interactive locators, page actions, and assertions.
 */
export class AutomationTestingPracticeDataEntryFormPage {
  readonly page: Page;
  readonly path: string = "/2018/09/automation-form.html";

  // --- Locators ---
  readonly home: Locator;
  readonly sundayInput: Locator;
  readonly mondayInput: Locator;
  readonly tuesdayInput: Locator;
  readonly automationTestingPractice: Locator;
  readonly wednesdayInput: Locator;
  readonly udemyCourses: Locator;
  readonly onlineTrainings: Locator;
  readonly blog: Locator;
  readonly playwrightpractice: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly textareaInput: Locator;
  readonly maleInput: Locator;
  readonly femaleInput: Locator;
  readonly thursdayInput: Locator;
  readonly fridayInput: Locator;
  readonly saturdayInput: Locator;
  readonly country: Locator;
  readonly colors: Locator;
  readonly animals: Locator;
  readonly datepickerInput: Locator;
  readonly txtdateInput: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  readonly submitButton: Locator;
  readonly wikipedia1WikipediaSearchInput: Locator;
  readonly home_1: Locator;
  readonly singlefileinput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.home = page.getByRole("a" as any, { name: "Home" });
    this.sundayInput = page.locator("[data-test=\"sunday\"]");
    this.mondayInput = page.locator("[data-test=\"monday\"]");
    this.tuesdayInput = page.locator("[data-test=\"tuesday\"]");
    this.automationTestingPractice = page.getByRole("a" as any, { name: "Automation Testing Practice" });
    this.wednesdayInput = page.locator("[data-test=\"wednesday\"]");
    this.udemyCourses = page.getByRole("a" as any, { name: "Udemy Courses" });
    this.onlineTrainings = page.getByRole("a" as any, { name: "Online Trainings" });
    this.blog = page.getByRole("a" as any, { name: "Blog" });
    this.playwrightpractice = page.getByRole("a" as any, { name: "PlaywrightPractice" });
    this.nameInput = page.locator("[data-test=\"name\"]");
    this.emailInput = page.locator("[data-test=\"email\"]");
    this.phoneInput = page.locator("[data-test=\"phone\"]");
    this.textareaInput = page.locator("[data-test=\"textarea\"]");
    this.maleInput = page.locator("[data-test=\"male\"]");
    this.femaleInput = page.locator("[data-test=\"female\"]");
    this.thursdayInput = page.locator("[data-test=\"thursday\"]");
    this.fridayInput = page.locator("[data-test=\"friday\"]");
    this.saturdayInput = page.locator("[data-test=\"saturday\"]");
    this.country = page.locator("[data-test=\"country\"]");
    this.colors = page.locator("[data-test=\"colors\"]");
    this.animals = page.locator("[data-test=\"animals\"]");
    this.datepickerInput = page.locator("[data-test=\"datepicker\"]");
    this.txtdateInput = page.locator("[data-test=\"txtDate\"]");
    this.startDateInput = page.locator("[data-test=\"start-date\"]");
    this.endDateInput = page.locator("[data-test=\"end-date\"]");
    this.submitButton = page.getByRole("button" as any, { name: "Submit" });
    this.wikipedia1WikipediaSearchInput = page.locator("[data-test=\"Wikipedia1_wikipedia-search-input\"]");
    this.home_1 = page.getByRole("a" as any, { name: "Home" });
    this.singlefileinput = page.locator("[data-test=\"singleFileInput\"]");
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
    await expect(this.page).toHaveURL(new RegExp("/2018/09/automation-form\\.html"));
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
