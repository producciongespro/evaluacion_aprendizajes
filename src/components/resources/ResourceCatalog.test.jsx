import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { resources } from '@/data/resources';
import { ResourceCatalog } from './ResourceCatalog';

describe('ResourceCatalog', () => {
  it('renders every approved resource as an article', () => {
    render(<ResourceCatalog resources={resources} />);

    expect(screen.getAllByRole('article')).toHaveLength(11);
    expect(
      screen.getByRole('heading', { name: 'Evaluación diagnóstica' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: /abrir documento: evaluación diagnóstica/i,
      }),
    ).toHaveAttribute('href', '/documents/evaluacion-diagnostica.pdf');

    const regulationCard = screen
      .getByRole('heading', {
        name: 'Reglamento de Evaluación de los Aprendizajes y de la Conducta',
      })
      .closest('article');

    expect(within(regulationCard).getByText('Normativa')).toBeInTheDocument();
    expect(within(regulationCard).getByText('Año 2026')).toBeInTheDocument();
    expect(
      within(regulationCard).getByText('Sitio web externo'),
    ).toBeInTheDocument();
  });

  it('shows an explicit empty state', () => {
    render(<ResourceCatalog resources={[]} />);

    expect(screen.getByRole('status')).toHaveTextContent(
      'No hay recursos disponibles',
    );
  });
});
