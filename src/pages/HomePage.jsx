import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Mail,
  ScrollText,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <>
      <section className="border-b border-learning-sky-100 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <div className="inline-flex size-16 items-center justify-center rounded-full border-[6px] border-learning-teal-600 bg-white text-learning-teal-800 shadow-[0_16px_32px_rgba(15,23,42,0.12)]">
                <GraduationCap size={34} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <p className="mt-6 font-semibold uppercase tracking-[0.2em] text-brand-800">
                Ministerio de Educación Pública
              </p>
              <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Centro de Recursos para la Evaluación de los Aprendizajes
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                Orientamos los procesos de evaluación en las modalidades, ciclos
                y niveles del Sistema Educativo Público Costarricense.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/orientaciones"
                  className="inline-flex items-center gap-2 rounded-md bg-learning-teal-700 px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-learning-teal-800"
                >
                  Consultar orientaciones
                  <ArrowRight size={19} aria-hidden="true" />
                </Link>
                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-2 rounded-md border border-learning-sky-200 bg-white px-5 py-3 font-semibold text-brand-800 transition-colors hover:border-learning-sky-600 hover:bg-learning-sky-50"
                >
                  Contacto
                  <Mail size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div
              className="hidden aspect-square w-64 items-center justify-center rounded-full border-[24px] border-learning-amber-400 bg-white text-center shadow-[0_22px_44px_rgba(15,23,42,0.14),inset_0_-5px_0_rgba(15,23,42,0.08)] lg:flex"
              aria-hidden="true"
            >
              <div className="max-w-36">
                <ScrollText className="mx-auto text-brand-800" size={40} />
                <p className="mt-3 text-xl font-black leading-tight text-slate-950">
                  Orientación técnica
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-start gap-8 md:grid-cols-[auto_1fr]">
          <div className="inline-flex size-[68px] justify-self-start rounded-full border-[6px] border-learning-indigo-500 bg-white p-3 text-learning-indigo-700 shadow-sm">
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
