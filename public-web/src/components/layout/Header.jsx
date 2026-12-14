import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import calificameLogo from '@/assets/calificame_marcagua.png';
import mepLogo from '@/assets/logotipoMEP.png';
import { externalNavigationItems, navigationItems } from '@/data/navigation';

const linkClasses = ({ isActive }) =>
  clsx(
    'relative inline-flex min-h-12 items-center rounded-lg px-4 py-3 text-base font-semibold transition duration-200 motion-reduce:transition-none',
    'after:absolute after:inset-x-4 after:bottom-2 after:h-0.5 after:rounded-full after:transition-opacity after:duration-200 motion-reduce:after:transition-none',
    isActive
      ? 'bg-learning-sky-100 text-brand-900 shadow-sm after:bg-learning-teal-600 after:opacity-100'
      : 'text-slate-700 after:bg-learning-teal-600 after:opacity-0 hover:bg-slate-50 hover:text-brand-900 hover:after:opacity-100',
  );

const externalLinkClasses =
  'inline-flex rounded-md p-1 transition-colors hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-800';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b border-slate-200 bg-white text-slate-900 shadow-sm">
      <a
        href="#main-content"
        className="absolute left-3 top-3 z-50 -translate-y-24 rounded-md bg-brand-900 px-4 py-2 font-semibold text-white focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <nav
        className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5"
        aria-label="Navegación principal"
      >
        <div className="flex items-center justify-between gap-4">
          <NavLink to="/" onClick={() => setIsOpen(false)}>
            <img
              src={mepLogo}
              alt="Ministerio de Educación Pública de Costa Rica"
              className="h-14 w-auto sm:h-16 lg:h-20"
            />
          </NavLink>
          <button
            type="button"
            className="rounded-md p-3 text-brand-900 transition-colors hover:bg-brand-50 active:bg-brand-100 md:hidden"
            aria-expanded={isOpen}
            aria-controls="main-navigation"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <div
            id="main-navigation"
            className="hidden items-center gap-1.5 rounded-xl border border-slate-100 bg-white/80 p-1 md:flex"
          >
            {navigationItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClasses}>
                {item.label}
              </NavLink>
            ))}
            {externalNavigationItems.map((item) => (
              <a
                key={item.url}
                href={item.url}
                className={externalLinkClasses}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} (abre en una pestaña nueva)`}
              >
                <img
                  src={calificameLogo}
                  alt={item.imageAlt}
                  className="h-12 w-auto object-contain sm:h-14"
                />
              </a>
            ))}
          </div>
        </div>
        {isOpen && (
          <div className="mt-4 grid gap-1 border-t border-slate-200 pt-4 md:hidden">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClasses}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            {externalNavigationItems.map((item) => (
              <a
                key={item.url}
                href={item.url}
                className={externalLinkClasses}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} (abre en una pestaña nueva)`}
                onClick={() => setIsOpen(false)}
              >
                <img
                  src={calificameLogo}
                  alt={item.imageAlt}
                  className="h-12 w-auto object-contain"
                />
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
