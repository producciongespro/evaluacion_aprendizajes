import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openPdfLab } from './pdf-lab.mjs';

const dist = new URL('../admin-web/dist/', import.meta.url);
const bind = '127.0.0.1';
const methods = new Set(['GET', 'POST']);
const headers = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };

function json(res, status, value) {
  res.writeHead(status, { ...headers, 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
}

async function readTitle(req, res) {
  if (req.headers['content-type'] !== 'application/json') { json(res, 415, { error: 'Se esperaba JSON.' }); return null; }
  let input = '';
  req.setEncoding('utf8');
  for await (const chunk of req) {
    input += chunk;
    if (Buffer.byteLength(input) > 4096) {
      json(res, 413, { error: 'La solicitud es demasiado grande.' });
      return null;
    }
  }
  let data;
  try { data = JSON.parse(input); } catch { json(res, 400, { error: 'JSON no válido.' }); return null; }
  const title = typeof data?.title === 'string' ? data.title.trim() : '';
  if (title.length < 1 || title.length > 120) { json(res, 400, { error: 'El título debe tener entre 1 y 120 caracteres.' }); return null; }
  return title;
}

export function createPrototype({ pdfLab = null } = {}) {
  const resources = new Map();
  let sequence = 0;
  return createServer(async (req, res) => {
    try {
      const origin = 'http://' + bind + ':' + req.socket.localPort;
      if (req.headers.host !== new URL(origin).host) return json(res, 403, { error: 'Solo se permite el acceso local.' });
      if (!methods.has(req.method)) return json(res, 405, { error: 'Método no permitido.' });
      const path = new URL(req.url, origin).pathname;
      const labPath = '/api/prototype/pdf-lab';
      if (pdfLab && (path === labPath || path.startsWith(labPath + '/'))) {
        if (req.method === 'GET') {
          if (path === pdfLab.download) {
            const pdf = await pdfLab.pdf();
            if (pdf.length === 0) return json(res, 404, { error: 'Documento no disponible.' });
            res.writeHead(200, { ...headers, 'content-type': 'application/pdf', 'content-disposition': 'attachment; filename="documento-ficticio.pdf"' });
            return res.end(pdf);
          }
          if (path === labPath || path === labPath + '/current') {
            const state = await pdfLab.status();
            return json(res, 200, path === labPath ? state : { current: state.current });
          }
        }
        if (req.method === 'POST') {
          if (req.headers.origin !== origin) return json(res, 403, { error: 'Solo se permite la sesión de prueba local.' });
          if (path === labPath + '/draft') return json(res, 200, await pdfLab.stage());
          if (path === labPath + '/publish') {
            if (!await pdfLab.publish()) return json(res, 409, { error: 'No hay un reemplazo pendiente.' });
            return json(res, 200, await pdfLab.status());
          }
        }
        return json(res, 404, { error: 'Ruta de prueba no encontrada.' });
      }
      if (req.method === 'GET' && path === '/api/prototype/public/resources') {
        return json(res, 200, [...resources.values()].filter(r => r.status === 'published').map(({ id, title }) => ({ id, title })));
      }
      if (req.method === 'GET' && path === '/api/prototype/admin/resources') {
        return json(res, 200, [...resources.values()]);
      }
      if (req.method === 'POST') {
        if (req.headers.origin !== origin) return json(res, 403, { error: 'La solicitud no viene del prototipo local.' });
        if (path === '/api/prototype/admin/resources') {
          const title = await readTitle(req, res);
          if (title === null) return;
          const value = { id: ++sequence, title, status: 'draft' };
          resources.set(value.id, value);
          return json(res, 201, value);
        }
        const match = /^\/api\/prototype\/admin\/resources\/(\d+)\/(edit|publish|retire)$/.exec(path);
        if (match) {
          const value = resources.get(Number(match[1]));
          if (!value) return json(res, 404, { error: 'Recurso no encontrado.' });
          const action = match[2];
          const expected = action === 'retire' ? 'published' : 'draft';
          if (value.status !== expected) return json(res, 409, { error: 'El estado del recurso no permite esta acción.' });
          if (action === 'edit') {
            const title = await readTitle(req, res);
            if (title === null) return;
            if (value.status !== 'draft') return json(res, 409, { error: 'El recurso ya no es un borrador.' });
            value.title = title;
          } else {
            value.status = action === 'publish' ? 'published' : 'retired';
          }
          return json(res, 200, value);
        }
      }
      if (req.method === 'GET') {
        const page = path === '/' || path === '/admin' ? 'index.html' : path === '/vista-prueba' ? 'vista-prueba.html' : null;
        const asset = /^\/assets\/[a-zA-Z0-9._-]+\.(js|css)$/.test(path) ? path.slice(1) : null;
        if (page || asset) {
          try {
            const body = await readFile(fileURLToPath(new URL(page ?? asset, dist)));
            const type = page ? 'text/html' : asset.endsWith('.css') ? 'text/css' : 'text/javascript';
            res.writeHead(200, { ...headers, 'content-type': type + '; charset=utf-8' });
            return res.end(body);
          } catch (error) {
            if (error.code !== 'ENOENT') throw error;
            return json(res, 404, { error: 'Primero compilá el prototipo con npm run prototype:build.' });
          }
        }
      }
      return json(res, 404, { error: 'Ruta no encontrada.' });
    } catch {
      if (!res.headersSent) json(res, 500, { error: 'No se pudo completar la solicitud.' });
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PROTOTYPE_PORT ?? 4178);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Puerto local inválido.');
  const pdfLab = process.env.EVAL_PDF_CONTAINER ? await openPdfLab(process.env.EVAL_PDF_CONTAINER) : null;
  createPrototype({ pdfLab }).listen(port, bind, () => console.log('Prototipo local: http://' + bind + ':' + port + '/admin'));
}
