import { FileText } from 'lucide-react';
import { ResourceCatalog } from '@/components/resources/ResourceCatalog';
import { resources } from '@/data/resources';

export function ResourcesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="mb-12 max-w-3xl">
        <FileText className="text-brand-700" size={42} aria-hidden="true" />
        <h1 className="mt-5 text-3xl font-bold text-slate-950 sm:text-4xl">
          Documentos y orientaciones
        </h1>
        <p className="mt-4 leading-7 text-slate-700">
          Consulte normativa, instrumentos y orientaciones técnicas para apoyar
          los procesos de evaluación de los aprendizajes.
        </p>
      </div>
      <ResourceCatalog resources={resources} />
    </section>
  );
}
