//Listo
import { test, expect } from '@playwright/test';

test('Seleccionar persona 3 por <h3> y tomar screenshot', async ({ page }) => {

  await page.goto('https://www.imdb.com/');

  await page.getByLabel('Open navigation drawer').locator('svg').click();
  await page.getByLabel('Go to Born today').click();
  await page.getByTestId('selected-input-chip-list-birthday-05-13').click();
  await page.getByTestId('accordion-item-birthdayAccordion').click();

  // Fecha en inglés
  await page.getByTestId('birthday-input-test-id').click();
  await page.getByTestId('birthday-input-test-id').fill('12-05');

  await page.locator('div').filter({ hasText: /^See results$/ }).click();
  await page.getByTestId('adv-search-get-results').click();

  // ⭐ Esperar a que aparezcan los <h3>
  await page.waitForSelector('h3.ipc-title__text');

  // ⭐ Seleccionar el <h3> de la persona 3
  const thirdPersonH3 = page.locator('h3.ipc-title__text').nth(2);

  // Obtener el nombre
  const personName = await thirdPersonH3.innerText();
  const safeName = personName.replace(/[^a-z0-9]/gi, '_').toLowerCase();

  // ⭐ Scroll suave hacia el <h3>
  await thirdPersonH3.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);

  // ⭐ Click en el <h3> con navegación
  await Promise.all([
    page.waitForNavigation(),
    thirdPersonH3.click()
  ]);

  // ⭐ Screenshot
  await page.screenshot({
    path: `screenshot_${safeName}.png`,
    fullPage: true
  });

  console.log(`✔️ Screenshot guardado como: screenshot_${safeName}.png`);
});
