import PropTypes from 'prop-types';
import clsx from 'clsx';

const labels = { pdf: 'PDF', web: 'Sitio web' };

export function ResourceTypeBadge({ fileType, source, status }) {
  if (status === 'unavailable') {
    return (
      <span className="inline-flex shrink-0 rounded-full bg-red-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-red-900">
        No disponible
      </span>
    );
  }

  return (
    <span
      className={clsx(
        'inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide',
        source === 'external'
          ? 'bg-amber-100 text-amber-900'
          : 'bg-brand-100 text-brand-900',
      )}
    >
      {labels[fileType]}
      {source === 'external' ? ' externo' : ''}
    </span>
  );
}

ResourceTypeBadge.propTypes = {
  fileType: PropTypes.oneOf(['pdf', 'web']).isRequired,
  source: PropTypes.oneOf(['local', 'external']).isRequired,
  status: PropTypes.oneOf(['available', 'unavailable']),
};
