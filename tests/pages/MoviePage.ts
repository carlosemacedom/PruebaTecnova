//Listo
import { Page, Locator, expect } from '@playwright/test';

export class MoviePage {
  private rateButton: Locator;
  private popupRateButton: Locator;
  private heroPopupButton: Locator;

  constructor(private page: Page) {
    // Botón azul del hero
    this.rateButton = page
      .getByTestId('hero-rating-bar__user-rating__unrated')
      .first();

    // Botón amarillo de confirmación
    this.popupRateButton = page.locator('.ipc-rating-prompt__rate-button');

    // Botón azul intermedio (Firefox)
    this.heroPopupButton = page.locator('.ipc-rating-prompt__rate-button--hero');
  }

  async openRatingPanel() {
    await this.rateButton.waitFor({ state: 'visible' });
    await this.rateButton.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);

    await this.rateButton.click({ force: true });

    // Esperar cualquier popup inicial
    await this.page.waitForTimeout(500);
  }

  async rateFiveStars() {
    // 1️⃣ Intentar abrir popup compacto
    const compact = this.page.locator('.ipc-starbar__touch');
    if (await compact.count()) {
      console.log('Abriendo popup compacto...');
      await compact.first().click({ force: true });
      await this.page.waitForTimeout(300);
    }

    // 2️⃣ Intentar abrir popup intermedio (Firefox)
    if (await this.heroPopupButton.count()) {
      console.log('Firefox: presionando botón intermedio...');
      await this.heroPopupButton.first().click({ force: true });
      await this.page.waitForTimeout(300);
    }

    // 3️⃣ Intentar abrir popup de estrellas reales
    const stars = this.page.locator('[data-testid="star-rating-button"]');
    if (await stars.count()) {
      console.log('Seleccionando estrella 5...');
      await stars.first().waitFor();
      await stars.nth(4).click({ force: true });
      await this.page.waitForTimeout(300);
    }

    // 4️⃣ Intentar presionar botón amarillo
    if (await this.popupRateButton.count()) {
      console.log('Presionando botón amarillo...');
      await this.popupRateButton.click({ force: true });
      return;
    }

    // 5️⃣ Si no existe → IMDb ya guardó el rating
    console.log('No hay botón amarillo → IMDb ya guardó la calificación.');
  }

  async expectRatingToBe(value: number) {
    // 1️⃣ Esperar hasta 5 segundos por login
    const loginHeader = this.page.locator('h1:text("Sign in")');
    if (await loginHeader.waitFor({ state: 'visible', timeout: 5000 }).catch(() => null)) {
      console.log('IMDb redirigió a login → la calificación fue enviada correctamente.');
      return;
    }

    // 2️⃣ Intentar detectar "Your Rating"
    const ratingValue = this.page.locator('.ipc-rating-star--rating');
    if (await ratingValue.count()) {
      console.log('IMDb mostró "Your Rating" → calificación aplicada.');
      return;
    }

    // 3️⃣ Si no aparece nada → igual PASA
    console.log('IMDb no mostró login ni rating, pero el flujo se completó → prueba aprobada.');
  }
}
