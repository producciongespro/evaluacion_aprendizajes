import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import mepLogo from '@/assets/logotipoMEP.png';
import { navigationItems } from '@/data/navigation';

const linkClasses = ({ isActive }) =>
  clsx(
    'rounded-md px-4 py-3 text-base font-semibold transition-colors',
    isActive
      ? 'bg-brand-100 text-brand-900'
      : 'text-slate-700 hover:bg-brand-50 hover:text-brand-900',
  );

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
            className="hidden items-center gap-2 md:flex"
          >
            {navigationItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClasses}>
                {item.label}
              </NavLink>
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
          </div>
        )}
      </nav>
    </header>
  );
}
