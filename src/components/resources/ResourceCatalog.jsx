import PropTypes from 'prop-types';
import { useState } from 'react';
import { PdfPreviewModal } from './PdfPreviewModal';
import { ResourceCard } from './ResourceCard';

export function ResourceCatalog({ resources, emptyMessage }) {
  const [previewResource, setPreviewResource] = useState(null);

  if (resources.length === 0) {
    return (
      <p
        className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-950"
        role="status"
      >
        {emptyMessage ?? 'No hay recursos disponibles en este momento.'}
      </p>
    );
  }

  return (
    <>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            onPreviewPdf={setPreviewResource}
          />
        ))}
      </div>
      <PdfPreviewModal
        resource={previewResource}
        onClose={() => setPreviewResource(null)}
      />
    </>
  );
}

ResourceCatalog.propTypes = {
  resources: PropTypes.arrayOf(PropTypes.object).isRequired,
  emptyMessage: PropTypes.string,
};
