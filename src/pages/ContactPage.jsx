import { Mail, Phone } from 'lucide-react';

export function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 xl:py-16">
      <div className="max-w-4xl">
        <div className="inline-flex size-14 items-center justify-center rounded-full border-[5px] border-learning-sky-600 bg-white text-learning-sky-800 shadow-sm">
          <Mail size={27} strokeWidth={1.7} aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-3xl font-black text-slate-950 sm:text-4xl">
          Contacto
        </h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-700">
          Comuníquese con el Departamento de Evaluación de los Aprendizajes
          mediante los canales institucionales.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <a
            className="group flex items-center gap-4 rounded-lg border border-learning-teal-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-learning-teal-600 hover:bg-learning-teal-50 hover:shadow-md active:bg-learning-teal-100 motion-reduce:transform-none motion-reduce:transition-none"
            href="tel:+50622567011"
          >
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border-[5px] border-learning-teal-600 bg-white text-learning-teal-800 shadow-sm">
              <Phone aria-hidden="true" />
            </span>
            <span>
              <span className="block font-semibold">Teléfono</span>
              <span className="mt-1 block text-slate-600 underline-offset-4 group-hover:text-learning-teal-800 group-hover:underline">
                2256-7011
              </span>
            </span>
          </a>
          <a
            className="group flex items-center gap-4 rounded-lg border border-learning-sky-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-learning-sky-600 hover:bg-learning-sky-50 hover:shadow-md active:bg-learning-sky-100 motion-reduce:transform-none motion-reduce:transition-none"
            href="mailto:evaprendizaje@mep.go.cr"
          >
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border-[5px] border-learning-sky-600 bg-white text-learning-sky-800 shadow-sm">
              <Mail aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">Correo electrónico</span>
              <span className="mt-1 block break-all text-slate-600 underline-offset-4 group-hover:text-learning-sky-800 group-hover:underline">
                evaprendizaje@mep.go.cr
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
