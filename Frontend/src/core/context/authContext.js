import {
  createContext,
  createElement,
  useCallback,
  useMemo,
  useState,
} from 'react';

export const AuthContext = createContext(null);

function leerSesionGuardada() {
  return {
    token: localStorage.getItem('token'),
    userId: localStorage.getItem('userId'),
    clubId: localStorage.getItem('clubId'),
  };
}

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(leerSesionGuardada);

  const iniciarSesion = useCallback(({ token, userId, clubId = null }) => {
    if (!token || userId == null) {
      throw new Error('No se puede iniciar una sesión sin token y usuario.');
    }

    const nuevaSesion = {
      token: String(token),
      userId: String(userId),
      clubId: clubId == null ? null : String(clubId),
    };

    localStorage.setItem('token', nuevaSesion.token);
    localStorage.setItem('userId', nuevaSesion.userId);
    if (nuevaSesion.clubId == null) {
      localStorage.removeItem('clubId');
    } else {
      localStorage.setItem('clubId', nuevaSesion.clubId);
    }

    setSesion(nuevaSesion);
  }, []);

  const actualizarClubId = useCallback((clubId) => {
    const nuevoClubId = clubId == null ? null : String(clubId);
    if (nuevoClubId == null) {
      localStorage.removeItem('clubId');
    } else {
      localStorage.setItem('clubId', nuevoClubId);
    }

    setSesion((actual) => ({ ...actual, clubId: nuevoClubId }));
  }, []);

  const cerrarSesion = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('clubId');
    setSesion({ token: null, userId: null, clubId: null });
  }, []);

  const valor = useMemo(() => ({
    ...sesion,
    autenticado: Boolean(sesion.token && sesion.userId),
    iniciarSesion,
    actualizarClubId,
    cerrarSesion,
  }), [sesion, iniciarSesion, actualizarClubId, cerrarSesion]);

  return createElement(AuthContext.Provider, { value: valor }, children);
}