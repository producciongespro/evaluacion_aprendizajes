import { chromium, expect } from '@playwright/test';
import { once } from 'node:events';
import { createPrototype } from '../api/prototype.mjs';

const server = createPrototype().listen(0, '127.0.0.1');
let browser;
try {
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(origin + '/admin');
  await expect(page.getByRole('heading', { name: 'Panel de prueba' })).toBeVisible();
  await page.getByLabel('Título ficticio').fill('Guía ficticia para la prueba');
  await page.getByRole('button', { name: 'Crear borrador' }).click();
  await expect(page.getByText('Borrador', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Editar', exact: true }).click();
  await page.getByLabel('Título ficticio').fill('Guía ficticia actualizada');
  await page.getByRole('button', { name: 'Guardar cambios' }).click();
  await expect(page.getByRole('status')).toHaveText('Borrador actualizado.');
  await page.getByRole('link', { name: 'Ver vista pública de prueba' }).click();
  await expect(page.getByText('No hay recursos publicados.')).toBeVisible();
  await page.getByRole('link', { name: 'Volver al panel de prueba' }).click();
  await page.getByRole('button', { name: 'Publicar', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Recurso publicado.');
  await page.getByRole('link', { name: 'Ver vista pública de prueba' }).click();
  await expect(page.getByText('Guía ficticia actualizada')).toBeVisible();
  await page.getByRole('link', { name: 'Volver al panel de prueba' }).click();
  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button', { name: 'Retirar', exact: true }).click();
  await expect(page.getByText('Publicado', { exact: true })).toBeVisible();
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Retirar', exact: true }).click();
  await expect(page.getByText('Retirado', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Ver vista pública de prueba' }).click();
  await expect(page.getByText('No hay recursos publicados.')).toBeVisible();
  console.log('Chromium: edición de borrador, publicación, cancelación y retiro verificados.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
