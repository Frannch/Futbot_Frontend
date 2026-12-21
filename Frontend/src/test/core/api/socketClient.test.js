import { describe, expect, it } from 'vitest';
import { construirUrlSocket } from '../../../core/api/socketClient.js';

describe('construirUrlSocket', () => {
  it('normaliza la ruta y codifica los parámetros', () => {
    expect(construirUrlSocket(
      'ws/ligas',
      { token: 'token de prueba', omitido: null },
      'wss://api.example.com/',
    )).toBe('wss://api.example.com/ws/ligas?token=token%20de%20prueba');
  });

  it('omite la query cuando no hay parámetros', () => {
    expect(construirUrlSocket('/ws/ligas', {}, 'ws://localhost:8000'))
      .toBe('ws://localhost:8000/ws/ligas');
  });
});
