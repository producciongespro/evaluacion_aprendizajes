import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { once } from 'node:events';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { openPdfLab, samplePdf } from '../api/pdf-lab.mjs';
import { createPrototype } from '../api/prototype.mjs';

const exec = promisify(execFile);
const container = process.env.EVAL_PDF_CONTAINER;
const lab = await openPdfLab(container);
assert.deepEqual((await lab.status()).versions, [1], 'La prueba requiere un volumen nuevo.');
const server = createPrototype({ pdfLab: lab }).listen(0, '127.0.0.1');
let browser;
try {
  await once(server, 'listening');
  const url = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(url + '/vista-prueba');
  const link = page.getByRole('link', { name: 'Descargar PDF ficticio' });
  await expect(link).toBeVisible();
  const stable = await link.getAttribute('href');
  async function verify(version) {
    await expect(link).toHaveAttribute('href', stable);
    const pending = page.waitForEvent('download');
    await link.click();
    const download = await pending;
    assert.equal(download.suggestedFilename(), 'documento-ficticio.pdf');
    assert.deepEqual(await readFile(await download.path()), samplePdf(version));
    console.log('Descarga real byte por byte: versión ' + version + ' desde ' + stable);
  }
  await verify(1);
  await page.goto(url + '/admin');
  await page.getByRole('button', { name: 'Preparar versión 2' }).click();
  await expect(page.getByRole('button', { name: 'Publicar versión 2' })).toBeVisible();
  await page.goto(url + '/vista-prueba');
  await verify(1);
  await page.goto(url + '/admin');
  await page.getByRole('button', { name: 'Publicar versión 2' }).click();
  await expect(page.getByText('Versión vigente: 2')).toBeVisible();
  await page.goto(url + '/vista-prueba');
  await verify(2);
  await exec('docker', ['restart', container], { windowsHide: true, timeout: 30000 });
  await openPdfLab(container);
  await page.reload();
  await verify(2);
  await page.goto(url + '/admin');
  await expect(page.getByText('Versiones guardadas: 1, 2.')).toBeVisible();
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
