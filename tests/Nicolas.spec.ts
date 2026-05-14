
//Listo
import { test, expect } from '@playwright/test';

test('Nicolas Cage → Actor → Upcoming → primera película Completed', async ({ page }) => {
  await page.goto('https://www.imdb.com', { waitUntil: 'domcontentloaded' });

  // Buscar Nicolas Cage
  const searchBox = page.locator('div[role="combobox"] input');
  await searchBox.fill('Nicolas Cage');
  await page.keyboard.press('Enter');
  await page.waitForLoadState('networkidle');

  // Entrar al perfil
  const cageLink = page.locator('a').filter({ hasText: /^Nicolas Cage/i }).first();
  await cageLink.click();
  await page.waitForLoadState('networkidle');

  // Bajar a Actor
  const actorHeader = page.locator('h3', { hasText: 'Actor' }).first();
  await actorHeader.scrollIntoViewIfNeeded();

  // Accordion Upcoming
  const upcomingAccordion = page.getByTestId(
    'accordion-item-amzn1.imdb.concept.name_credit_category.a9ab2a8b-9153-4edb-a27a-7c2346830d77-Upcoming'
  );

  await upcomingAccordion.click();
  await page.waitForTimeout(800);

  // DEBUG
  const debugText = await upcomingAccordion.innerText();
  console.log('CONTENIDO UPCOMING:\n', debugText);

  // ============================
  // ⭐ INTEGRACIÓN DEL SELECTOR QUE PEDISTE
  // ============================

  // Contenedor del primer crédito Completed (tu testID real)
  const completedItem = page.getByTestId(
    'unrel_cred_amzn1.imdb.concept.name_credit_category.a9ab2a8b-9153-4edb-a27a-7c2346830d77_1'
  );

  // Dentro del contenedor, tomar el link del TÍTULO
  const titleLink = completedItem.locator('a.ipc-metadata-list-summary-item__t').first();

  // Scroll y click forzado
  await titleLink.scrollIntoViewIfNeeded();
  await titleLink.click({ force: true });

  // Validar que entró a la página de la película
  await expect(page).toHaveURL(/title/);
});
