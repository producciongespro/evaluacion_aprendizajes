import { expect, test } from '@playwright/test';

test('abre los cinco accesos rápidos de Inicio sin depender del menú', async ({
  page,
}) => {
  for (const [label, path] of [
    ['Consultar documentos oficiales', '/official-documents'],
    ['Circulares', '/circulars'],
    ['Recursos', '/resources'],
    ['Reglamentos', '/regulations'],
    ['Contacto', '/contacto'],
  ]) {
    await page.goto('/');
    const quick = page.getByRole('navigation', { name: 'Accesos rápidos' });
    const link = quick.getByRole('link', { name: label, exact: true });
    await expect(quick.getByRole('link')).toHaveCount(5);
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const box = await link.boundingBox();
      expect(box.height).toBeGreaterThanOrEqual(48);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    await link.focus();
    await expect(link).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(path + '$'));
  }
});

test('abre los cuatro apartados en el menú público', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Navegación principal' });
  for (const [label, route, count] of [
    ['Documentos oficiales', 'official-documents', 9],
    ['Circulares', 'circulars', 0],
    ['Recursos', 'resources', 1],
    ['Reglamentos', 'regulations', 1],
  ]) {
    const menu = nav.getByRole('button', { name: 'Abrir menú' });
    if (await menu.isVisible()) await menu.click();
    await nav.getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp('/' + route + '$'));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(label);
    await expect(page.getByRole('article')).toHaveCount(count);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
