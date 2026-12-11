import { fireEvent, render, screen } from '@testing-library/react';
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
      screen.getByRole('button', {
        name: /abrir documento: evaluación diagnóstica/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: /abrir recurso externo: ministerio de educación pública/i,
      }),
    ).toHaveAttribute('href', 'https://www.mep.go.cr/');

    expect(screen.queryByText('Normativa')).not.toBeInTheDocument();
    expect(screen.queryByText('Año 2026')).not.toBeInTheDocument();
    expect(screen.queryByText('Sitio web externo')).not.toBeInTheDocument();
    expect(screen.queryByText('Abrir documento')).not.toBeInTheDocument();
  });

  it('opens the official summative assessment PDF outside the preview modal', () => {
    render(<ResourceCatalog resources={resources} />);

    const link = screen.getByRole('link', {
      name: /abrir recurso externo: instrumento de evaluación sumativa/i,
    });
    expect(link).toHaveAttribute(
      'href',
      'https://ddc.mep.go.cr/deva/documentosyorientaciones/pdfs/lineamientos_tecnicos_del_instrumento_de_evaluacion_sumativa.pdf',
    );
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer noopener');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows an explicit empty state', () => {
    render(<ResourceCatalog resources={[]} />);

    expect(screen.getByRole('status')).toHaveTextContent(
      'No hay recursos disponibles',
    );
  });

  it('opens available PDF resources in a modal with download and close actions', () => {
    render(<ResourceCatalog resources={resources} />);

    fireEvent.click(
      screen.getByRole('button', {
        name: /abrir documento: evaluación diagnóstica/i,
      }),
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByTitle('Vista previa PDF: Evaluación diagnóstica'),
    ).toHaveAttribute('src', '/documents/evaluacion-diagnostica.pdf');
    expect(
      screen.getByRole('link', {
        name: /descargar pdf: evaluación diagnóstica/i,
      }),
    ).toHaveAttribute('href', '/documents/evaluacion-diagnostica.pdf');

    fireEvent.click(screen.getByRole('button', { name: 'Cerrar visor PDF' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
