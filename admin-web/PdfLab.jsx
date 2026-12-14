import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const endpoint = '/api/prototype/pdf-lab';
const download = endpoint + '/documento-ficticio.pdf';
export function PdfLab({ admin }) {
  const [data, setData] = useState(null);
  const [available, setAvailable] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    let live = true;
    fetch(admin ? endpoint : endpoint + '/current')
      .then(res => res.ok ? res.json() : null)
      .then(result => {
        if (result && live) { setData(result); setAvailable(true); }
      })
      .catch(() => { if (live) setError('No se pudo consultar la prueba de PDF.'); });
    return () => { live = false; };
  }, [admin]);
  async function action(name) {
    setPending(true);
    setError('');
    try {
      const response = await fetch(endpoint + '/' + name, { method: 'POST' });
      if (!response.ok) throw new Error('No se pudo completar el cambio en MySQL.');
      setData(await response.json());
    } catch {
      setError('No se pudo completar el cambio en MySQL.');
    } finally {
      setPending(false);
    }
  }
  if (!available && !error) return null;
  return <section aria-labelledby="pdf-lab">
    <h2 id="pdf-lab">Versiones de PDF · prueba con MySQL</h2>
    {error && <p role="alert">{error}</p>}
    {data && <>
      <p role="status">Versión vigente: {data.current}</p>
      <a href={download}>Descargar PDF ficticio</a>
      {admin && <>
        <p>Versiones guardadas: {data.versions.join(', ')}.</p>
        {data.current === 1 && !data.draft && <button type="button" disabled={pending} onClick={() => action('draft')}>Preparar versión 2</button>}
        {data.draft && <button type="button" disabled={pending} onClick={() => action('publish')}>Publicar versión 2</button>}
      </>}
    </>}
  </section>;
}
PdfLab.propTypes = { admin: PropTypes.bool.isRequired };
