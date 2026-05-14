//Listo
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { MenuPage } from '../pages/MenuPage';
import { TopBoxOfficePage } from '../pages/TopBoxOfficePage';
import { MoviePage } from '../pages/MoviePage';

test('Calificar con 5 estrellas la segunda película del Top Box Office', async ({ page }) => {
  const home = new HomePage(page);
  const menu = new MenuPage(page);
  const top = new TopBoxOfficePage(page);
  const movie = new MoviePage(page);

  await home.goto();
  await home.openMenu();
  await menu.goToTopBoxOffice();
  await top.openSecondMovie();   // ← AHORA SÍ entra al detalle

  await movie.openRatingPanel();
  await movie.rateFiveStars();
  await movie.expectRatingToBe(5);
});
