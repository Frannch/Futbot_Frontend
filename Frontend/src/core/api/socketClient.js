const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';
const SOCKET_BASE_URL = import.meta.env.VITE_WS_URL
  ?? API_URL.replace(/^http/, 'ws');

export function construirUrlSocket(ruta, parametros = {}, baseUrl = SOCKET_BASE_URL) {
  const rutaNormalizada = ruta.startsWith('/') ? ruta : `/${ruta}`;
  const query = new URLSearchParams();

  Object.entries(parametros).forEach(([clave, valor]) => {
    if (valor !== undefined && valor !== null) {
      query.set(clave, String(valor));
    }
  });

  const queryString = query.toString().replace(/\+/g, '%20');
  return `${baseUrl.replace(/\/+$/, '')}${rutaNormalizada}${queryString ? `?${queryString}` : ''}`;
}

export function crearSocket(ruta, parametros = {}, baseUrl = SOCKET_BASE_URL) {
  return new WebSocket(construirUrlSocket(ruta, parametros, baseUrl));
}