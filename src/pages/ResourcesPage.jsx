import PropTypes from 'prop-types';
import { FileText } from 'lucide-react';
import { ResourceCatalog } from '@/components/resources/ResourceCatalog';
import { belongsToSection } from '@/data/catalogSections';
import { resources } from '@/data/resources';

export function ResourcesPage({ section }) {
  const visibleResources = section
    ? resources.filter((resource) => belongsToSection(resource, section.key))
    : resources;

  return (
    <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 xl:py-16">
      <div className="mb-8 max-w-3xl sm:mb-12">
        <FileText className="text-brand-700" size={42} aria-hidden="true" />
        <h1 className="mt-5 text-3xl font-bold text-slate-950 sm:text-4xl">
          {section?.label ?? 'Documentos y orientaciones'}
        </h1>
        <p className="mt-4 leading-7 text-slate-700">
          {section?.description ??
            'Consulte normativa, instrumentos y orientaciones técnicas para apoyar los procesos de evaluación de los aprendizajes.'}
        </p>
      </div>
      <ResourceCatalog
        resources={visibleResources}
        emptyMessage={section?.emptyMessage}
      />
    </section>
  );
}
ResourcesPage.propTypes = {
  section: PropTypes.shape({
    key: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    emptyMessage: PropTypes.string,
  }),
};
