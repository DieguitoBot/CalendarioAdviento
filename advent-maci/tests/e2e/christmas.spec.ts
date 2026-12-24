import { test, expect, type Page } from '@playwright/test';

async function openAlbum(page: Page) {
  await page.clock.install({ time: new Date('2026-12-24T17:00:00Z') });
  await page.goto('/');
  await page.getByRole('button', { name: 'Omitir animación' }).click();
  await page.getByRole('button', { name: /^Día 24:/ }).click();
  await page.getByRole('button', { name: 'Abrir la caja sorpresa' }).click();
  await page.getByRole('tab', { name: 'Nuestros recuerdos' }).click();
  const album = page.getByRole('region', { name: 'Galería de recuerdos' });
  await expect(album).toBeVisible();
  await album.scrollIntoViewIfNeeded();
  return album;
}

test('el álbum recorre las seis fotos completas y responde al teclado y a cambios rápidos', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const album = await openAlbum(page);
  const choices = album.getByRole('button', { name: /^Ver recuerdo/ });
  await expect(choices).toHaveCount(6);
  for (let index = 0; index < 6; index++) {
    await choices.nth(index).click();
    await expect(choices.nth(index)).toHaveAttribute('aria-pressed', 'true');
    const photo = album.locator('.memory-slide.is-active img');
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(photo).toHaveCSS('object-fit', 'contain');
  }
  await expect(album.locator('.memory-slide.is-active img')).toHaveAttribute('data-rotation', '90');
  await album.getByRole('button', { name: 'Siguiente recuerdo' }).click();
  await expect(choices.first()).toHaveAttribute('aria-pressed', 'true');
  await choices.first().focus();
  await page.keyboard.press('End');
  await expect(choices.last()).toHaveAttribute('aria-pressed', 'true');
  await expect(album.locator('.memory-slide').first()).toHaveCSS('transition-duration', '0s');
  await page.keyboard.press('ArrowRight');
  await expect(choices.first()).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(choices.last()).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Home');
  await album.getByRole('button', { name: 'Siguiente recuerdo' }).dblclick({ delay: 30 });
  await expect(choices.nth(2)).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

for (const width of [360, 390, 768, 1440]) {
  test(`Navidad se adapta a ${width}px sin recortar ni desbordar`, async ({ page }) => {
    await page.setViewportSize({ width, height: width > 639 ? 1100 : 844 });
    const album = await openAlbum(page);
    const dialog = page.getByRole('dialog');
    expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const image of await album.locator('img').all()) {
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    }
    await album.screenshot({ path: `screenshots/11-album-navidad-${width}.png`, animations: 'disabled' });
    await album.getByRole('button', { name: /^Ver recuerdo 6:/ }).click();
    await album.locator('.memory-keepsake').screenshot({ path: `screenshots/12-selfie-navidad-${width}.png`, animations: 'disabled' });
  });
}

test('deslizar cambia de foto y el desplazamiento vertical conserva el recuerdo', async ({ page }) => {
  const album = await openAlbum(page);
  const stage = album.locator('.memory-stage');
  await stage.dispatchEvent('touchstart', { touches: [{ identifier: 0, clientX: 250, clientY: 100 }] });
  await stage.dispatchEvent('touchend', { touches: [], changedTouches: [{ identifier: 0, clientX: 100, clientY: 110 }] });
  await expect(album.getByRole('button', { name: /^Ver recuerdo 2:/ })).toHaveAttribute('aria-pressed', 'true');
  await stage.dispatchEvent('touchstart', { touches: [{ identifier: 0, clientX: 250, clientY: 100 }] });
  await stage.dispatchEvent('touchend', { touches: [], changedTouches: [{ identifier: 0, clientX: 200, clientY: 250 }] });
  await expect(album.getByRole('button', { name: /^Ver recuerdo 2:/ })).toHaveAttribute('aria-pressed', 'true');
});

test('un archivo que falla permite continuar con los otros recuerdos', async ({ page }) => {
  await page.route('**/navidad-luces-de-navidad*', route => route.abort());
  const album = await openAlbum(page);
  await expect(album.getByText('Este recuerdo no se pudo cargar. Puedes seguir con los demás.')).toBeVisible();
  await album.getByRole('button', { name: 'Siguiente recuerdo' }).click();
  await expect(album.locator('.memory-slide.is-active img')).toHaveAttribute('alt', /conos de helado/);
  await expect.poll(() => album.locator('.memory-slide.is-active img').evaluate((img: HTMLImageElement) => img.naturalWidth > 0)).toBe(true);
});

test('movimiento reducido permite recorrer el álbum y salir con Escape', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const album = await openAlbum(page);
  await expect(page.locator('.maci-open')).toHaveCSS('animation-name', 'none');
  await expect(album.locator('.memory-slide').first()).toHaveCSS('transition-duration', '0s');
  await album.getByRole('button', { name: 'Siguiente recuerdo' }).click();
  await expect(album.getByRole('button', { name: /^Ver recuerdo 2:/ })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^Día 24:/ })).toBeFocused();
});
