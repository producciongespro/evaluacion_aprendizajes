import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';

function renderAt(route) {
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App routes', () => {
  it('renders the home page', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Centro de Recursos para la Evaluación de los Aprendizajes',
      }),
    ).toBeInTheDocument();
    const calificameLink = screen.getByRole('link', {
      name: /califícame/i,
    });

    expect(calificameLink).toHaveAttribute(
      'href',
      'https://recursos.mep.go.cr/0_calificame/app/index.html?id_app=27',
    );
    expect(calificameLink).toHaveAttribute('target', '_blank');
    expect(calificameLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(document.title).toBe('Evaluación de los Aprendizajes | MEP');
  });

  it('renders the resources page', () => {
    renderAt('/orientaciones');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /documentos y orientaciones/i,
      }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Documentos y orientaciones | MEP');
  });

  it('renders the contact page with its document title', () => {
    renderAt('/contacto');
    expect(
      screen.getByRole('heading', { level: 1, name: /contacto/i }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Contacto | Evaluación de los Aprendizajes');
  });

  it('renders the not found page for an unknown route', () => {
    renderAt('/ruta-inexistente');
    expect(
      screen.getByRole('heading', { level: 1, name: /página no encontrada/i }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Página no encontrada | MEP');
  });
});
