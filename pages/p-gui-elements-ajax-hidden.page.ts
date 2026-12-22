import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for AutomationTestingPracticeHiddenElementsAjaxPage
 * Encapsulates interactive locators, page actions, and assertions.
 */
export class AutomationTestingPracticeHiddenElementsAjaxPage {
  readonly page: Page;
  readonly path: string = "/p/gui-elements-ajax-hidden.html";

  // --- Locators ---
  readonly home: Locator;
  readonly udemyCourses: Locator;
  readonly automationTestingPractice: Locator;
  readonly onlineTrainings: Locator;
  readonly blog: Locator;
  readonly playwrightpractice: Locator;
  readonly input1Input: Locator;
  readonly input2Input: Locator;
  readonly checkbox1Input: Locator;
  readonly checkbox2Input: Locator;
  readonly toggleinputButton: Locator;
  readonly togglecheckboxButton: Locator;
  readonly loadcontentButton: Locator;
  readonly home_1: Locator;
  readonly postsAtom: Locator;
  readonly singlefileinput: Locator;
  readonly uploadSingleFileButton: Locator;
  readonly multiplefilesinput: Locator;
  readonly uploadMultipleFilesButton: Locator;
  readonly inputF88aInput: Locator;
  readonly inputE85bInput: Locator;
  readonly input5c65Input: Locator;
  readonly input1535Input: Locator;
  readonly input3da5Input: Locator;
  readonly element1: Locator;
  readonly element2: Locator;
  readonly element3: Locator;
  readonly element4: Locator;
  readonly a9d47: Locator;
  readonly wikipedia1WikipediaSearchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.home = page.getByRole("a" as any, { name: "Home" });
    this.udemyCourses = page.getByRole("a" as any, { name: "Udemy Courses" });
    this.automationTestingPractice = page.getByRole("a" as any, { name: "Automation Testing Practice" });
    this.onlineTrainings = page.getByRole("a" as any, { name: "Online Trainings" });
    this.blog = page.getByRole("a" as any, { name: "Blog" });
    this.playwrightpractice = page.getByRole("a" as any, { name: "PlaywrightPractice" });
    this.input1Input = page.locator("[data-test=\"input1\"]");
    this.input2Input = page.locator("[data-test=\"input2\"]");
    this.checkbox1Input = page.locator("[data-test=\"checkbox1\"]");
    this.checkbox2Input = page.locator("[data-test=\"checkbox2\"]");
    this.toggleinputButton = page.locator("[data-test=\"toggleInput\"]");
    this.togglecheckboxButton = page.locator("[data-test=\"toggleCheckbox\"]");
    this.loadcontentButton = page.locator("[data-test=\"loadContent\"]");
    this.home_1 = page.getByRole("a" as any, { name: "Home" });
    this.postsAtom = page.getByRole("a" as any, { name: "Posts (Atom)" });
    this.singlefileinput = page.locator("[data-test=\"singleFileInput\"]");
    this.uploadSingleFileButton = page.getByRole("button" as any, { name: "Upload Single File" });
    this.multiplefilesinput = page.locator("[data-test=\"multipleFilesInput\"]");
    this.uploadMultipleFilesButton = page.getByRole("button" as any, { name: "Upload Multiple Files" });
    this.inputF88aInput = page.locator("page.locator(\"div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-center-outer:nth-of-type(1) > div.column-center-inner:nth-of-type(1) > div.main:nth-of-type(1) > div.widget:nth-of-type(5) > div.widget-content:nth-of-type(1) > div.table-container:nth-of-type(1) > table:nth-of-type(1) > tbody:nth-of-type(1) > tr:nth-of-type(1) > td:nth-of-type(4) > input:nth-of-type(1)\")");
    this.inputE85bInput = page.locator("page.locator(\"div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-center-outer:nth-of-type(1) > div.column-center-inner:nth-of-type(1) > div.main:nth-of-type(1) > div.widget:nth-of-type(5) > div.widget-content:nth-of-type(1) > div.table-container:nth-of-type(1) > table:nth-of-type(1) > tbody:nth-of-type(1) > tr:nth-of-type(2) > td:nth-of-type(4) > input:nth-of-type(1)\")");
    this.input5c65Input = page.locator("page.locator(\"div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-center-outer:nth-of-type(1) > div.column-center-inner:nth-of-type(1) > div.main:nth-of-type(1) > div.widget:nth-of-type(5) > div.widget-content:nth-of-type(1) > div.table-container:nth-of-type(1) > table:nth-of-type(1) > tbody:nth-of-type(1) > tr:nth-of-type(3) > td:nth-of-type(4) > input:nth-of-type(1)\")");
    this.input1535Input = page.locator("page.locator(\"div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-center-outer:nth-of-type(1) > div.column-center-inner:nth-of-type(1) > div.main:nth-of-type(1) > div.widget:nth-of-type(5) > div.widget-content:nth-of-type(1) > div.table-container:nth-of-type(1) > table:nth-of-type(1) > tbody:nth-of-type(1) > tr:nth-of-type(4) > td:nth-of-type(4) > input:nth-of-type(1)\")");
    this.input3da5Input = page.locator("page.locator(\"div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-center-outer:nth-of-type(1) > div.column-center-inner:nth-of-type(1) > div.main:nth-of-type(1) > div.widget:nth-of-type(5) > div.widget-content:nth-of-type(1) > div.table-container:nth-of-type(1) > table:nth-of-type(1) > tbody:nth-of-type(1) > tr:nth-of-type(5) > td:nth-of-type(4) > input:nth-of-type(1)\")");
    this.element1 = page.getByRole("a" as any, { name: "1" });
    this.element2 = page.getByRole("a" as any, { name: "2" });
    this.element3 = page.getByRole("a" as any, { name: "3" });
    this.element4 = page.getByRole("a" as any, { name: "4" });
    this.a9d47 = page.locator("page.locator(\"div.content:nth-of-type(3) > div.content-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.content-inner:nth-of-type(2) > div.main-outer:nth-of-type(2) > div.fauxborder-left:nth-of-type(2) > div.region-inner:nth-of-type(2) > div.columns:nth-of-type(1) > div.columns-inner:nth-of-type(4) > div.column-right-outer:nth-of-type(3) > div.column-right-inner:nth-of-type(1) > aside:nth-of-type(1) > div.sidebar:nth-of-type(1) > div.widget:nth-of-type(1) > div.wikipedia-search-main-container:nth-of-type(1) > form.wikipedia-search-form:nth-of-type(1) > div.wikipedia-searchtable:nth-of-type(1) > span:nth-of-type(1) > a.wikipedia-search-wiki-link:nth-of-type(1)\")");
    this.wikipedia1WikipediaSearchInput = page.locator("[data-test=\"Wikipedia1_wikipedia-search-input\"]");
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
    await expect(this.page).toHaveURL(new RegExp("/p/gui-elements-ajax-hidden\\.html"));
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
