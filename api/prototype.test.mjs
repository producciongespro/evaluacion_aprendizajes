import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createPrototype } from './prototype.mjs';

test('sólo expone los recursos ficticios publicados y no persiste datos', async (t) => {
  async function launch() {
    const server = createPrototype().listen(0, '127.0.0.1');
    t.after(() => new Promise(resolve => server.close(resolve)));
    await once(server, 'listening');
    return 'http://127.0.0.1:' + server.address().port;
  }
  const base = await launch();
  const pub = '/api/prototype/public/resources';
  const admin = '/api/prototype/admin/resources';
  const list = async (url, path) => (await fetch(url + path)).json();
  const post = (path, body, origin = base) => fetch(base + path, {
    method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
  assert.deepEqual(await list(base, pub), []);
  assert.equal((await post(admin, { title: ' ' })).status, 400);
  assert.equal((await post(admin, { title: 'No autorizado' }, 'http://example.test')).status, 403);
  const created = await post(admin, { title: 'Recurso ficticio' });
  assert.equal(created.status, 201);
  const draft = await created.json();
  assert.equal(draft.status, 'draft');
  assert.deepEqual(await list(base, admin), [draft]);
  assert.deepEqual(await list(base, pub), []);
  assert.equal((await post(admin + '/' + draft.id + '/edit', { title: 'Título editado' })).status, 200);
  assert.deepEqual(await list(base, pub), []);
  assert.equal((await post(admin + '/999/publish')).status, 404);
  assert.equal((await post(admin + '/' + draft.id + '/publish')).status, 200);
  assert.deepEqual(await list(base, pub), [{ id: draft.id, title: 'Título editado' }]);
  assert.equal((await post(admin + '/' + draft.id + '/publish')).status, 409);
  assert.equal((await post(admin + '/' + draft.id + '/edit', { title: 'No permitido' })).status, 409);
  assert.equal((await post(admin + '/' + draft.id + '/retire')).status, 200);
  assert.deepEqual(await list(base, pub), []);
  assert.equal((await list(base, admin))[0].status, 'retired');
  assert.equal((await post(admin + '/' + draft.id + '/publish')).status, 409);
  const fresh = await launch();
  assert.deepEqual(await list(fresh, pub), []);
});
