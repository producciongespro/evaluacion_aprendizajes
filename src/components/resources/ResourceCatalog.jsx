import PropTypes from 'prop-types';
import { ResourceCard } from './ResourceCard';

export function ResourceCatalog({ resources }) {
  if (resources.length === 0) {
    return (
      <p
        className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-950"
        role="status"
      >
        No hay recursos disponibles en este momento.
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {resources.map((resource) => (
        <ResourceCard key={resource.id} resource={resource} />
      ))}
    </div>
  );
}

ResourceCatalog.propTypes = {
  resources: PropTypes.arrayOf(PropTypes.object).isRequired,
};
