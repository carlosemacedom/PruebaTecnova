//Listo
import { Page, Locator } from '@playwright/test';

export class MenuPage {
  private topBoxOffice: Locator;

  constructor(private page: Page) {
    this.topBoxOffice = this.page.getByLabel('Go to Top box office');
  }

  async goToTopBoxOffice() {
    await this.topBoxOffice.waitFor({ state: 'visible' });
    await this.topBoxOffice.click();
  }
}
