import { expect, test } from '@playwright/test';

async function openMobileMenuIfNeeded(page) {
  const menuButton = page.getByRole('button', { name: 'Abrir menú' });

  if (await menuButton.isVisible()) {
    await menuButton.click();
  }
}

test('navigates through the main public routes', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Centro de Recursos para la Evaluación de los Aprendizajes',
  );
  await expect(page).toHaveTitle('Evaluación de los Aprendizajes | MEP');

  await openMobileMenuIfNeeded(page);
  await page
    .getByRole('link', { name: 'Orientaciones', exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/orientaciones$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    /Documentos y orientaciones/,
  );
  await expect(page).toHaveTitle('Documentos y orientaciones | MEP');
  await expect(page.getByRole('article')).toHaveCount(11);
  await expect(
    page.getByRole('button', {
      name: /Abrir documento: Evaluación diagnóstica/i,
    }),
  ).toBeVisible();
  await page
    .getByRole('button', {
      name: /Abrir documento: Evaluación diagnóstica/i,
    })
    .click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(
    page.getByRole('link', {
      name: /Descargar PDF: Evaluación diagnóstica/i,
    }),
  ).toHaveAttribute('href', '/documents/evaluacion-diagnostica.pdf');
  await page.getByRole('button', { name: 'Cerrar visor PDF' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(
    page.getByText('Recurso temporalmente no disponible'),
  ).toBeVisible();

  await openMobileMenuIfNeeded(page);
  await page
    .getByRole('link', { name: 'Contacto', exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/contacto$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contacto');
  await expect(page).toHaveTitle('Contacto | Evaluación de los Aprendizajes');
});

test('shows a not found page', async ({ page }) => {
  await page.goto('/ruta-inexistente');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Página no encontrada',
  );
  await expect(page).toHaveTitle('Página no encontrada | MEP');
});
