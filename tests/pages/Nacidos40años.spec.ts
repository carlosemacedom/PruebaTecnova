//Listo
import { test, expect } from '@playwright/test';

test('Cumple el flujo solicitado sin aplicar filtros de fecha', async ({ page }) => {

  // ============================
  // 1) ENTRAR A IMDB
  // ============================
  await page.goto('https://www.imdb.com/');
  await page.waitForSelector('[aria-label="Open navigation drawer"]');

  // ============================
  // 2) ABRIR MENÚ
  // ============================
  await page.getByLabel('Open navigation drawer').locator('svg').click();

  // ============================
  // 3) IR A "Born Today"
  // ============================
  await page.getByLabel('Go to Born today').click();
  await page.waitForSelector('h3.ipc-title__text');

  // ============================
  // 4) ELIMINAR CUALQUIER BÚSQUEDA PREDETERMINADA
  // ============================
  const chips = page.locator('[data-testid="clear-search-chip"]');
  const count = await chips.count();

  for (let i = 0; i < count; i++) {
    await chips.nth(i).click();
  }

  // ============================
  // 5) DESPLEGAR "Fecha de nacimiento" (SOLO CUMPLIR EL TEXTO)
  // ============================
  const birthAccordion = page.locator('[data-testid="accordion-item-birthDateAccordion"]');
  const chevronRight = birthAccordion.locator('svg.ipc-icon--chevron-right');

  if (await chevronRight.isVisible()) {
    await chevronRight.click();
  }

  // ❌ NO aplicar filtros
  // ❌ NO llenar fechas
  // ✔ Solo desplegar

  // ============================
  // 6) ESPERAR LISTA DE PERSONAS
  // ============================
  await page.waitForSelector('h3.ipc-title__text');

  // ============================
  // 7) SELECCIONAR PRIMERA PERSONA
  // ============================
  const firstPerson = page.locator('h3.ipc-title__text').first();
  await firstPerson.scrollIntoViewIfNeeded();

  const name = await firstPerson.innerText();
  const safe = name.replace(/[^a-z0-9]/gi, '_').toLowerCase();

  await firstPerson.click();
  await page.waitForSelector('.ipc-html-content');

  // ============================
  // 8) ABRIR PRIMER ENLACE DE LA DESCRIPCIÓN
  // ============================
  const firstLink = page.locator('.ipc-html-content a').first();

  if (await firstLink.isVisible()) {
    await firstLink.click();
    await page.waitForSelector('body');
  }

  // ============================
  // 9) SCREENSHOT FINAL
  // ============================
  await page.screenshot({
    path: `screenshot_borntoday_${safe}.png`,
    fullPage: true
  });

  console.log(`✔️ Primera persona seleccionada: ${name}`);
});
