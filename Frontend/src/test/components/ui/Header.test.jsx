import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Header from '../../../components/ui/Header.jsx';

describe('Header UI', () => {
  afterEach(() => {
    cleanup();
  });

  it('renderiza contenido de marca, navegación y acciones mediante slots', () => {
    render(
      <Header
        brand={<a href="/">Mi aplicación</a>}
        navigation={<nav aria-label="Principal">Secciones</nav>}
        actions={<button type="button">Cuenta</button>}
      />,
    );

    expect(screen.getByRole('link', { name: 'Mi aplicación' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Principal' })).toHaveTextContent('Secciones');
    expect(screen.getByRole('button', { name: 'Cuenta' })).toBeInTheDocument();
  });

  it('permite omitir navegación y acciones', () => {
    render(<Header brand={<span>Marca</span>} />);

    expect(screen.getByRole('banner')).toHaveTextContent('Marca');
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });
});
