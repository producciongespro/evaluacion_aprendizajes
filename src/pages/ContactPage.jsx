import { Mail, Phone } from 'lucide-react';

export function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">
          Contacto
        </h1>
        <p className="mt-4 leading-7 text-slate-700">
          Comuníquese con el Departamento de Evaluación de los Aprendizajes
          mediante los canales institucionales.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-brand-600 hover:bg-brand-50 active:bg-brand-100"
            href="tel:+50622567011"
          >
            <span className="rounded-lg bg-brand-50 p-3 text-brand-700 group-hover:bg-white">
              <Phone aria-hidden="true" />
            </span>
            <span>
              <span className="block font-semibold">Teléfono</span>
              <span className="mt-1 block text-slate-600 underline-offset-4 group-hover:underline">
                2256-7011
              </span>
            </span>
          </a>
          <a
            className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-brand-600 hover:bg-brand-50 active:bg-brand-100"
            href="mailto:evaprendizaje@mep.go.cr"
          >
            <span className="rounded-lg bg-brand-50 p-3 text-brand-700 group-hover:bg-white">
              <Mail aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">Correo electrónico</span>
              <span className="mt-1 block break-all text-slate-600 underline-offset-4 group-hover:underline">
                evaprendizaje@mep.go.cr
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
