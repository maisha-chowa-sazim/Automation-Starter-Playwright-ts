import type { Page } from '@playwright/test';

/**
 * Base class for page objects. Extend this for each route or feature area.
 */
export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }
}
