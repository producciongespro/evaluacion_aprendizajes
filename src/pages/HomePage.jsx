import { ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-600 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
          <div className="max-w-3xl">
            <GraduationCap size={52} strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-6 font-semibold uppercase tracking-[0.2em] text-brand-100">
              Ministerio de Educación Pública
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Evaluación de los Aprendizajes
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">
              Orientamos los procesos de evaluación en las modalidades, ciclos y
              niveles del Sistema Educativo Público Costarricense.
            </p>
            <Link
              to="/orientaciones"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-brand-900 shadow-sm hover:bg-brand-50"
            >
              Consultar orientaciones
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-start gap-8 md:grid-cols-[auto_1fr]">
          <div className="inline-flex justify-self-start rounded-2xl bg-brand-50 p-4 text-brand-800">
            <BookOpen size={36} aria-hidden="true" />
          </div>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-slate-900">Nuestra labor</h2>
            <p className="mt-4 leading-7 text-slate-700">
              El Departamento de Evaluación de los Aprendizajes es una instancia
              de la Dirección de Desarrollo Curricular que brinda orientación
              técnica para que la evaluación responda a la política educativa
              vigente.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
