//Listo
import { Page } from '@playwright/test';

export class HomePage {
  menuButton;

  constructor(private page: Page) {
    this.menuButton = this.page.locator('#imdbHeader-navDrawerOpen, button[aria-label="Open Navigation Drawer"]');
;
  }

  async goto() {
    await this.page.goto('https://www.imdb.com/');
  }

  async openMenu() {
    await this.menuButton.click();
  }
}
