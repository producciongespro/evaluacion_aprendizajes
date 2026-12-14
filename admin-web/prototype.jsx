import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './prototype.css';
import { PdfLab } from './PdfLab.jsx';

const base = '/api/prototype/';
async function request(path, options) {
  const res = await fetch(base + path, options);
  const value = await res.json();
  if (!res.ok) throw new Error(value.error);
  return value;
}
function View() {
  const admin = document.body.dataset.view === 'admin';
  const endpoint = admin ? 'admin/resources' : 'public/resources';
  const [resources, setResources] = useState(null);
  const [title, setTitle] = useState('');
  const [editing, setEditing] = useState(null);
  const labels = { draft: 'Borrador', published: 'Publicado', retired: 'Retirado' };
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    let live = true;
    request(endpoint).then(items => { if (live) setResources(items); })
      .catch(() => { if (live) setError('No se pudieron cargar los recursos.'); });
    return () => { live = false; };
  }, [endpoint]);
  async function act(action, message) {
    setError('');
    setNotice('');
    setPending(true);
    try {
      await action();
      setResources(await request(endpoint));
      setNotice(message);
    } catch (failure) {
      setError(failure.message || 'No se pudo completar la acción.');
    } finally {
      setPending(false);
    }
  }
  function save(event) {
    event.preventDefault();
    const path = editing === null ? endpoint : endpoint + '/' + editing + '/edit';
    act(async () => {
      await request(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title }) });
      setTitle('');
      setEditing(null);
    }, editing === null ? 'Borrador creado.' : 'Borrador actualizado.');
  }
  function retire(id) {
    if (!window.confirm('¿Retirar el recurso de la vista pública?')) return;
    act(() => request(endpoint + '/' + id + '/retire', { method: 'POST' }), 'Recurso retirado.');
  }
  return <main>
    <p className="tag">Evaluación de los Aprendizajes · Prototipo local</p>
    <h1>{admin ? 'Panel de prueba' : 'Vista pública de prueba'}</h1>
    <p>Solo datos ficticios. No usa cuentas institucionales y se borra al cerrar el servidor.</p>
    <a href={admin ? '/vista-prueba' : '/admin'}>{admin ? 'Ver vista pública de prueba' : 'Volver al panel de prueba'}</a>
    <PdfLab admin={admin} />
    {admin && <form onSubmit={save}>
      <label htmlFor="title">Título ficticio</label>
      <input id="title" required maxLength={120} value={title} onChange={e => setTitle(e.target.value)} />
      <button disabled={pending || !title.trim()}>{editing === null ? 'Crear borrador' : 'Guardar cambios'}</button>
      {editing !== null && <button type="button" disabled={pending} onClick={() => {
        setEditing(null);
        setTitle('');
      }}>Cancelar edición</button>}
    </form>}
    {error && <p role="alert">{error}</p>}
    <p role="status">{notice || (resources === null && !error ? 'Cargando…' : '')}</p>
    {resources?.length === 0 && <p>{admin ? 'No hay recursos de prueba.' : 'No hay recursos publicados.'}</p>}
    {!!resources?.length && <ul>{resources.map(resource => <li key={resource.id}>
      <strong>{resource.title}</strong>
      {admin && <span> {labels[resource.status]}</span>}
      {admin && resource.status === 'published' && <button type="button" disabled={pending} onClick={() => retire(resource.id)}>Retirar</button>}
      {admin && resource.status === 'draft' && <button type="button" disabled={pending} onClick={() => {
        setEditing(resource.id);
        setTitle(resource.title);
        document.getElementById('title')?.focus();
      }}>Editar</button>}
      {admin && resource.status === 'draft' && <button type="button" disabled={pending || editing === resource.id} onClick={() =>
        act(() => request(endpoint + '/' + resource.id + '/publish', { method: 'POST' }), 'Recurso publicado.')
      }>Publicar</button>}
    </li>)}</ul>}
  </main>;
}
createRoot(document.getElementById('root')).render(<View />);
