import PropTypes from 'prop-types';
import clsx from 'clsx';
import {
  BookOpenCheck,
  Building2,
  ExternalLink,
  FileDown,
  FileText,
  Scale,
} from 'lucide-react';
import { ResourceTypeBadge } from './ResourceTypeBadge';

const categoryIcons = {
  evaluacion: BookOpenCheck,
  institucional: Building2,
  instrumentos: FileText,
  normativa: Scale,
  orientaciones: BookOpenCheck,
};

const categoryPresentation = {
  evaluacion: {
    accent: 'bg-brand-600',
    icon: 'bg-brand-50 text-brand-800',
    label: 'Evaluación',
    labelColor: 'text-brand-800',
  },
  institucional: {
    accent: 'bg-slate-500',
    icon: 'bg-slate-100 text-slate-700',
    label: 'Institucional',
    labelColor: 'text-slate-700',
  },
  instrumentos: {
    accent: 'bg-teal-600',
    icon: 'bg-teal-50 text-teal-800',
    label: 'Instrumentos',
    labelColor: 'text-teal-800',
  },
  normativa: {
    accent: 'bg-amber-500',
    icon: 'bg-amber-50 text-amber-900',
    label: 'Normativa',
    labelColor: 'text-amber-900',
  },
  orientaciones: {
    accent: 'bg-indigo-500',
    icon: 'bg-indigo-50 text-indigo-800',
    label: 'Orientaciones',
    labelColor: 'text-indigo-800',
  },
};

const defaultPresentation = {
  accent: 'bg-brand-600',
  icon: 'bg-brand-50 text-brand-800',
  label: 'Recurso',
  labelColor: 'text-brand-800',
};

export function ResourceCard({ resource }) {
  const Icon = categoryIcons[resource.category] ?? FileText;
  const isExternal = resource.source === 'external';
  const isUnavailable = resource.status === 'unavailable';
  const ActionIcon = isExternal ? ExternalLink : FileDown;
  const action = isExternal ? 'Abrir recurso externo' : 'Abrir documento';
  const presentation =
    categoryPresentation[resource.category] ?? defaultPresentation;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
      <div className={clsx('h-1.5 w-full', presentation.accent)} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={clsx('shrink-0 rounded-xl p-3', presentation.icon)}
            >
              <Icon size={27} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p
                className={clsx(
                  'text-xs font-bold uppercase tracking-[0.12em]',
                  presentation.labelColor,
                )}
              >
                {presentation.label}
              </p>
              {resource.year && (
                <p className="mt-1 text-sm font-medium text-slate-500">
                  Año {resource.year}
                </p>
              )}
            </div>
          </div>
          <ResourceTypeBadge
            fileType={resource.fileType}
            source={resource.source}
            status={resource.status}
          />
        </div>
        <div className="mt-5 flex-1">
          <h2 className="text-xl font-bold leading-snug text-slate-950">
            {resource.title}
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            {resource.description}
          </p>
        </div>
      </div>
      <footer
        className={clsx(
          'border-t px-5 py-3.5 transition-colors sm:px-6',
          isUnavailable
            ? 'border-red-200 bg-red-50'
            : 'border-slate-200 bg-slate-50 group-hover:bg-brand-50',
        )}
      >
        {isUnavailable ? (
          <p
            className="flex min-h-11 items-center font-semibold text-red-900"
            role="status"
          >
            Recurso temporalmente no disponible
          </p>
        ) : (
          <a
            className="flex min-h-11 w-full items-center justify-between gap-3 rounded-md font-bold text-brand-800 underline-offset-4 group-hover:underline"
            href={resource.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${action}: ${resource.title}`}
          >
            <span>{action}</span>
            <ActionIcon className="shrink-0" size={19} aria-hidden="true" />
          </a>
        )}
      </footer>
    </article>
  );
}

ResourceCard.propTypes = {
  resource: PropTypes.shape({
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    fileType: PropTypes.oneOf(['pdf', 'web']).isRequired,
    source: PropTypes.oneOf(['local', 'external']).isRequired,
    status: PropTypes.oneOf(['available', 'unavailable']),
    title: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    year: PropTypes.number,
  }).isRequired,
};
