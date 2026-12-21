import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AuthProvider } from '../../../core/context/authContext.js';
import useAuth from '../../../core/hooks/useAuth.js';

describe('useAuth', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('restaura la sesión guardada y permite actualizar el club', () => {
    localStorage.setItem('token', 'token-guardado');
    localStorage.setItem('userId', 'usuario-1');

    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

    expect(result.current.autenticado).toBe(true);
    expect(result.current.userId).toBe('usuario-1');
    expect(result.current.clubId).toBeNull();

    act(() => result.current.actualizarClubId(7));

    expect(result.current.clubId).toBe('7');
    expect(localStorage.getItem('clubId')).toBe('7');
  });

  it('guarda y elimina las credenciales de la sesión', () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });

    act(() => {
      result.current.iniciarSesion({
        token: 'token-nuevo',
        userId: 3,
        clubId: 12,
      });
    });

    expect(result.current.autenticado).toBe(true);
    expect(localStorage.getItem('token')).toBe('token-nuevo');
    expect(localStorage.getItem('userId')).toBe('3');
    expect(localStorage.getItem('clubId')).toBe('12');

    act(() => result.current.cerrarSesion());

    expect(result.current.autenticado).toBe(false);
    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('userId')).toBeNull();
    expect(localStorage.getItem('clubId')).toBeNull();
  });
});
