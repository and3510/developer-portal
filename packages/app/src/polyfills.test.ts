import { gerarUuidV4, instalarPolyfills } from './polyfills';

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe('polyfill de crypto.randomUUID', () => {
  it('gera UUID v4 válido e diferente a cada chamada', () => {
    const ids = new Set(Array.from({ length: 1000 }, () => gerarUuidV4()));
    expect(ids.size).toBe(1000);
    ids.forEach(id => expect(id).toMatch(UUID_V4));
  });

  it('instala randomUUID quando o navegador não oferece (acesso por HTTP)', () => {
    const original = Object.getOwnPropertyDescriptor(globalThis.crypto, 'randomUUID');
    Object.defineProperty(globalThis.crypto, 'randomUUID', {
      value: undefined,
      configurable: true,
      writable: true,
    });
    try {
      instalarPolyfills();
      expect(globalThis.crypto.randomUUID()).toMatch(UUID_V4);
    } finally {
      if (original) {
        Object.defineProperty(globalThis.crypto, 'randomUUID', original);
      } else {
        delete (globalThis.crypto as any).randomUUID;
      }
    }
  });

  it('não substitui o randomUUID nativo quando ele existe (HTTPS)', () => {
    const nativo = jest.fn(() => '00000000-0000-4000-8000-000000000000');
    const original = Object.getOwnPropertyDescriptor(globalThis.crypto, 'randomUUID');
    Object.defineProperty(globalThis.crypto, 'randomUUID', {
      value: nativo,
      configurable: true,
      writable: true,
    });
    try {
      instalarPolyfills();
      expect(globalThis.crypto.randomUUID).toBe(nativo);
    } finally {
      if (original) {
        Object.defineProperty(globalThis.crypto, 'randomUUID', original);
      } else {
        delete (globalThis.crypto as any).randomUUID;
      }
    }
  });
});
