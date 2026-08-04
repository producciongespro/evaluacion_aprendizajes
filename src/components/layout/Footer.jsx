import { ExternalLink } from 'lucide-react';
import { institutionalLinks } from '@/data/navigation';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-2">
        <div>
          <p className="font-semibold text-white">
            Departamento de Evaluación de los Aprendizajes
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Ministerio de Educación Pública de Costa Rica
          </p>
        </div>
        <div>
          <h2 className="font-semibold text-white">Enlaces institucionales</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {institutionalLinks.map((link) => (
              <li key={link.url}>
                <a
                  className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {link.label}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
