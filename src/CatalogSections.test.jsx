import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';
import { belongsToSection, catalogSections } from './data/catalogSections';
import { resources } from './data/resources';

describe('apartados del catálogo', () => {
  it('clasifica cada entrada existente exactamente una vez', () => {
    for (const resource of resources) {
      expect(
        catalogSections.filter((section) =>
          belongsToSection(resource, section.key),
        ),
      ).toHaveLength(1);
    }
  });

  it.each([
    ['/official-documents', 'Documentos oficiales', 9],
    ['/circulars', 'Circulares', 0],
    ['/resources', 'Recursos', 1],
    ['/regulations', 'Reglamentos', 1],
  ])('carga %s con el inventario esperado', (path, title, count) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('heading', { level: 1, name: title }),
    ).toBeInTheDocument();
    expect(document.title).toBe(title + ' | MEP');
    expect(
      within(screen.getByRole('main')).queryAllByRole('article'),
    ).toHaveLength(count);
    expect(
      within(screen.getByRole('navigation')).getByRole('link', {
        name: title,
        exact: true,
      }),
    ).toHaveAttribute('aria-current', 'page');
    if (!count)
      expect(screen.getByRole('status')).toHaveTextContent(
        'Todavía no hay circulares',
      );
  });
});
