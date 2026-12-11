import PropTypes from 'prop-types';
import clsx from 'clsx';

const categoryPresentation = {
  evaluacion: {
    accent:
      'border-learning-teal-600 bg-learning-teal-100 text-learning-teal-800',
    orbit: 'border-learning-teal-200',
    triangle: 'border-t-learning-teal-600',
  },
  institucional: {
    accent: 'border-learning-sky-600 bg-learning-sky-100 text-learning-sky-800',
    orbit: 'border-learning-sky-200',
    triangle: 'border-t-learning-sky-600',
  },
  instrumentos: {
    accent:
      'border-learning-emerald-600 bg-learning-emerald-100 text-learning-teal-800',
    orbit: 'border-learning-emerald-200',
    triangle: 'border-t-learning-emerald-600',
  },
  normativa: {
    accent: 'border-learning-amber-500 bg-learning-amber-100 text-amber-900',
    orbit: 'border-learning-amber-200',
    triangle: 'border-t-learning-amber-500',
  },
  orientaciones: {
    accent:
      'border-learning-indigo-500 bg-learning-indigo-100 text-learning-indigo-700',
    orbit: 'border-learning-indigo-200',
    triangle: 'border-t-learning-indigo-500',
  },
};

const defaultPresentation = {
  accent: 'border-brand-600 bg-brand-100 text-brand-800',
  orbit: 'border-brand-200',
  triangle: 'border-t-brand-600',
};

function getTitleStyle(title) {
  if (title.length > 52) {
    return { fontSize: '0.76rem' };
  }

  if (title.length > 38) {
    return { fontSize: '0.86rem' };
  }

  if (title.length > 26) {
    return { fontSize: '0.98rem' };
  }

  return { fontSize: '1.12rem' };
}

export function ResourceCard({ onPreviewPdf, resource }) {
  const isExternal = resource.source === 'external';
  const isPdf = resource.fileType === 'pdf';
  const isUnavailable = resource.status === 'unavailable';
  const action = isExternal ? 'Abrir recurso externo' : 'Abrir documento';
  const presentation =
    categoryPresentation[resource.category] ?? defaultPresentation;
  const circleClasses = clsx(
    'relative mx-auto flex aspect-square w-44 items-center justify-center rounded-full border-[18px] bg-white p-5 text-center shadow-[0_18px_34px_rgba(15,23,42,0.12),inset_0_-4px_0_rgba(15,23,42,0.08)] transition duration-300 motion-reduce:transition-none sm:w-48',
    presentation.accent,
  );
  const circleTitle = (
    <h2
      className="max-w-[7.4rem] text-balance font-black leading-[1.05] text-slate-950"
      style={getTitleStyle(resource.title)}
    >
      {resource.title}
    </h2>
  );

  return (
    <article className="group flex h-full flex-col items-center text-center">
      <div className="relative">
        <span
          className={clsx(
            'absolute -inset-3 rounded-full border opacity-80',
            presentation.orbit,
          )}
          aria-hidden="true"
        />
        {isUnavailable ? (
          <div className={circleClasses}>{circleTitle}</div>
        ) : isPdf && !resource.openInNewTab ? (
          <button
            className={clsx(
              circleClasses,
              'hover:-translate-y-1 hover:rotate-2 hover:shadow-[0_24px_42px_rgba(15,23,42,0.18),inset_0_-4px_0_rgba(15,23,42,0.08)] focus-visible:-translate-y-1 focus-visible:rotate-2 motion-reduce:transform-none',
            )}
            type="button"
            onClick={() => onPreviewPdf(resource)}
            aria-label={`${action}: ${resource.title}`}
          >
            {circleTitle}
          </button>
        ) : (
          <a
            className={clsx(
              circleClasses,
              'hover:-translate-y-1 hover:rotate-2 hover:shadow-[0_24px_42px_rgba(15,23,42,0.18),inset_0_-4px_0_rgba(15,23,42,0.08)] focus-visible:-translate-y-1 focus-visible:rotate-2 motion-reduce:transform-none',
            )}
            href={resource.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${action}: ${resource.title}`}
          >
            {circleTitle}
          </a>
        )}
        <span
          className={clsx(
            'absolute left-1/2 top-4 h-0 w-0 -translate-x-1/2 border-x-[14px] border-t-[18px] border-x-transparent',
            presentation.triangle,
          )}
          aria-hidden="true"
        />
        <span
          className={clsx(
            'absolute bottom-4 left-1/2 h-0 w-0 -translate-x-1/2 rotate-180 border-x-[14px] border-t-[18px] border-x-transparent',
            presentation.triangle,
          )}
          aria-hidden="true"
        />
      </div>

      <div className="mt-6 flex flex-1 flex-col items-center">
        <p className="max-w-sm flex-1 text-pretty leading-7 text-slate-600">
          {resource.description}
        </p>

        {isUnavailable ? (
          <p className="mt-4 font-semibold text-red-900" role="status">
            Recurso temporalmente no disponible
          </p>
        ) : null}
      </div>
    </article>
  );
}

ResourceCard.propTypes = {
  onPreviewPdf: PropTypes.func.isRequired,
  resource: PropTypes.shape({
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    fileType: PropTypes.oneOf(['pdf', 'web']).isRequired,
    openInNewTab: PropTypes.bool,
    source: PropTypes.oneOf(['local', 'external']).isRequired,
    status: PropTypes.oneOf(['available', 'unavailable']),
    title: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    year: PropTypes.number,
  }).isRequired,
};
