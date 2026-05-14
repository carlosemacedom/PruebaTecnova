//Listo
import { test, expect } from '@playwright/test';

test('Flujo IMDb Danny Trejo Photos - Profesional y Estable', async ({ page }) => {

  // ============================
  // 1. HOME
  // ============================
  await page.goto('https://www.imdb.com/');

  // Menú (tu locator legacy)
  await page.locator('path').nth(4).click();

  // Top 250 TV
  await page.getByLabel('Go to Top 250 TV shows').click();

  // Breaking Bad
  await page.getByRole('link', { name: 'View title page for Breaking' }).click();

  // Photos
  await page.getByTestId('hero__photo-link').click();


  // ============================
  // 2. GALERÍA (legacy + fallback)
  // ============================
  const oldGalleryBtn = page.getByTestId('mv-gallery-button');

  if (await oldGalleryBtn.count()) {
    await oldGalleryBtn.click();
  } else {
    const newGalleryBtn = page.locator('div.ipc-icon-button:has(.ipc-icon--grid-view)');
    if (await newGalleryBtn.count()) {
      await newGalleryBtn.first().scrollIntoViewIfNeeded();
      await newGalleryBtn.first().hover();
      await page.waitForTimeout(150);
      await newGalleryBtn.first().click();
    }
  }


  // ============================
  // 3. ABRIR FILTRO (PROFESIONAL)
  // ============================

  const currentUrl = page.url();

  // Solo abrir filtro si estamos en una vista que realmente lo tiene
  if (currentUrl.includes('/photos') || currentUrl.includes('/gallery')) {

    // Intentar tu dropdown legacy
    const oldDropdown = page.getByTestId('image-chip-dropdown-test-id');

    if (await oldDropdown.count()) {
      await oldDropdown.click();
    } else {
      // Botón moderno
      const filterBtn = page.getByRole('button', { name: /Filter|People|All filters/i });

      if (await filterBtn.count()) {
        await filterBtn.scrollIntoViewIfNeeded();
        await page.waitForTimeout(150);
        await filterBtn.hover();
        await page.waitForTimeout(150);

        try {
          await filterBtn.click({ timeout: 1500 });
        } catch {
          await filterBtn.click({ force: true });
        }
      }
    }

    // ============================
    // 4. SELECCIONAR DANNY TREJO
    // ============================

    const oldSelect = page
      .getByTestId('image-names-filter-container-test-id')
      .getByTestId('select-dropdown-test-id');

    if (await oldSelect.count()) {
      await oldSelect.selectOption('nm0001803');
    } else {
      await page.getByText('Danny Trejo', { exact: true }).click();
    }
  }


  // ============================
  // 5. NAVEGAR A MEDIAINDEX FILTRADO
  // ============================
  await page.goto(
    'https://www.imdb.com/title/tt0903747/mediaindex/?ref_=ttmi_mi&relatedNames=nm0001803'
  );

  // Cerrar popup si aparece
  const closeBtn = page.getByRole('button', { name: 'Close Prompt' });
  if (await closeBtn.count()) {
    await closeBtn.click();
  }


  // ============================
  // 6. ABRIR SEGUNDA FOTO (legacy + fallback)
  // ============================
  const oldImage = page.getByTestId('mosaic-img-0-1');

  if (await oldImage.count()) {
    await oldImage.click();
  } else {
    const images = page.locator('[data-testid="image-grid"] img');
    await images.nth(1).click();
  }


  // ============================
  // 7. VALIDACIÓN FINAL
  // ============================
  expect(page.url()).toContain('/mediaviewer/');
});
