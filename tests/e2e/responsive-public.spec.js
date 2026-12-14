import { expect, test } from '@playwright/test';

for (const { width, height } of [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 820, height: 1180 },
  { width: 1024, height: 768 },
]) {
  test(
    'mantiene legibles las vistas públicas a ' + width + ' px',
    async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      const quick = page.getByRole('navigation', { name: 'Accesos rápidos' });
      const first = await quick.getByRole('link').first().boundingBox();
      expect(first.y + first.height).toBeLessThanOrEqual(height);
      const menu = page.getByRole('button', { name: 'Abrir menú' });
      await menu.click();
      await expect(
        page.getByRole('button', { name: 'Cerrar menú' }),
      ).toHaveAttribute('aria-expanded', 'true');
      await expect(
        page
          .getByRole('navigation', { name: 'Navegación principal' })
          .getByRole('link', { name: 'Circulares' }),
      ).toBeVisible();

      for (const path of [
        '/official-documents',
        '/circulars',
        '/resources',
        '/regulations',
        '/contacto',
      ]) {
        await page.goto(path);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
      }

      await page.goto('/official-documents');
      await page
        .getByRole('button', {
          name: /Abrir documento: Evaluación diagnóstica/,
        })
        .click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await expect(
        page.getByRole('link', {
          name: /Descargar PDF: Evaluación diagnóstica/,
        }),
      ).toBeInViewport();
      await page.getByRole('button', { name: 'Cerrar visor PDF' }).click();
      await expect(page.getByRole('dialog')).toBeHidden();
    },
  );
}
