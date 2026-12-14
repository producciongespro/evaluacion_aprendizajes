import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Download, X } from 'lucide-react';

export function PdfPreviewModal({ resource, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!resource) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    const previousActiveElement = document.activeElement;

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previousActiveElement?.focus?.();
    };
  }, [onClose, resource]);

  if (!resource) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 sm:p-5"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="flex h-[calc(100dvh-1.5rem)] w-full sm:h-[88dvh] max-w-6xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdf-preview-title"
      >
        <header className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-5">
          <h2
            id="pdf-preview-title"
            className="min-w-0 truncate text-base font-bold text-slate-950 sm:text-lg"
          >
            {resource.title}
          </h2>
          <div className="flex shrink-0 items-center gap-2">
            <a
              className="inline-flex size-11 items-center justify-center rounded-md text-brand-800 transition-colors hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              href={resource.url}
              download={resource.source === 'local' ? '' : undefined}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Descargar PDF: ${resource.title}`}
              title="Descargar PDF"
            >
              <Download size={22} strokeWidth={1.9} aria-hidden="true" />
            </a>
            <button
              ref={closeButtonRef}
              className="inline-flex size-11 items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800"
              type="button"
              onClick={onClose}
              aria-label="Cerrar visor PDF"
              title="Cerrar"
            >
              <X size={24} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </header>

        <iframe
          className="min-h-0 flex-1 bg-slate-100"
          src={resource.url}
          title={`Vista previa PDF: ${resource.title}`}
        />
      </section>
    </div>
  );
}

PdfPreviewModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  resource: PropTypes.shape({
    source: PropTypes.oneOf(['local', 'external']).isRequired,
    title: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
  }),
};
