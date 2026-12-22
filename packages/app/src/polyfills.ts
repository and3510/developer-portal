/**
 * `crypto.randomUUID` só existe em contexto seguro (HTTPS ou localhost).
 * Acessando o Backstage por HTTP (ex.: http://IP:7007), o cliente de
 * permissões do Backstage falha ao gerar o ID de cada consulta e tudo o que
 * depende de permissão some da tela (ex.: botão "Criar" do catálogo).
 *
 * `crypto.getRandomValues` existe também em HTTP, então geramos o UUID v4 com
 * ele. Esses IDs só ligam cada consulta de permissão à sua resposta.
 */
export function gerarUuidV4(): string {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40; // versão 4
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // variante RFC 4122
  const hex = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(
    16,
    20,
  )}-${hex.slice(20)}`;
}

export function instalarPolyfills(): void {
  const c = globalThis.crypto as Crypto | undefined;
  if (c && typeof c.randomUUID !== 'function') {
    Object.defineProperty(c, 'randomUUID', {
      value: gerarUuidV4,
      configurable: true,
      writable: true,
    });
  }
}

instalarPolyfills();
