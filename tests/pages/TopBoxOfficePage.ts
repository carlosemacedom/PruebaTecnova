//Listo
import { Page, Locator } from '@playwright/test';

export class TopBoxOfficePage {
  private secondMovieTitle: Locator;

  constructor(private page: Page) {
    this.secondMovieTitle = page.locator('.ipc-title-link-wrapper').nth(1);
  }

  async openSecondMovie() {
    await this.secondMovieTitle.click();
  }
}
