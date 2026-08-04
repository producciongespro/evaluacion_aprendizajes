import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-700">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-950">
        Página no encontrada
      </h1>
      <p className="mt-4 text-slate-700">
        La dirección solicitada no existe o fue trasladada.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-800 px-5 py-3 font-semibold text-white hover:bg-brand-900"
      >
        <Home size={18} aria-hidden="true" />
        Volver al inicio
      </Link>
    </section>
  );
}
