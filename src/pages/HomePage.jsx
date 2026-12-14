import {
  ArrowRight,
  BookOpen,
  FileText,
  FolderOpen,
  GraduationCap,
  Mail,
  Megaphone,
  Scale,
  ScrollText,
} from 'lucide-react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { catalogSections } from '@/data/catalogSections';

const icons = {
  documents: FileText,
  circulars: Megaphone,
  resources: FolderOpen,
  regulations: Scale,
};

const quickLinks = [
  ...catalogSections.map((section) => ({
    ...section,
    Icon: icons[section.key],
  })),
  { key: 'contact', label: 'Contacto', to: '/contacto', Icon: Mail },
];

export function HomePage() {
  return (
    <>
      <section className="border-b border-learning-sky-100 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-16 xl:py-28">
          <div className="grid items-center gap-12 xl:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <div className="inline-flex size-12 items-center justify-center rounded-full border-[5px] border-learning-teal-600 bg-white text-learning-teal-800 sm:size-16 sm:border-[6px] shadow-[0_16px_32px_rgba(15,23,42,0.12)]">
                <GraduationCap
                  className="size-6 sm:size-[34px]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand-800 sm:mt-6 sm:text-base sm:tracking-[0.2em]">
                Ministerio de Educación Pública
              </p>
              <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl xl:text-5xl">
                Centro de Recursos para la Evaluación de los Aprendizajes
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:mt-6 sm:text-lg sm:leading-8">
                Orientamos los procesos de evaluación en las modalidades, ciclos
                y niveles del Sistema Educativo Público Costarricense.
              </p>
              <nav
                aria-label="Accesos rápidos"
                className="mt-6 max-w-xl sm:mt-8"
              >
                <ul className="grid gap-3 sm:grid-cols-2">
                  {quickLinks.map(({ key, label, to, Icon }, index) => {
                    const primary = index === 0;

                    return (
                      <li
                        key={key}
                        className={primary ? 'sm:col-span-2' : undefined}
                      >
                        <Link
                          to={to}
                          className={clsx(
                            'group flex h-full min-h-14 items-center gap-3 rounded-xl border px-3 py-2 text-sm font-semibold shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800 motion-reduce:transition-none sm:px-4 sm:text-base',
                            primary
                              ? 'border-learning-teal-700 bg-learning-teal-700 text-white hover:bg-learning-teal-800'
                              : 'border-learning-sky-200 bg-white text-brand-900 hover:border-learning-sky-600 hover:bg-learning-sky-50',
                          )}
                        >
                          <span
                            className={clsx(
                              'grid size-9 shrink-0 place-items-center rounded-lg',
                              primary
                                ? 'bg-white/15'
                                : 'bg-learning-sky-100 text-brand-800',
                            )}
                          >
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            {primary ? 'Consultar documentos oficiales' : label}
                          </span>
                          <ArrowRight
                            size={17}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
            <div
              className="hidden aspect-square w-64 items-center justify-center rounded-full border-[24px] border-learning-amber-400 bg-white text-center shadow-[0_22px_44px_rgba(15,23,42,0.14),inset_0_-5px_0_rgba(15,23,42,0.08)] xl:flex"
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
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16">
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
