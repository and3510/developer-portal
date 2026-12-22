/**
 * Remove o que não pode ser digitado no nome: espaços, acentos e símbolos.
 * Ficam apenas letras sem acento, números, hífen (-) e underline (_).
 */
export const filtrarCaracteres = (valor: string): string =>
  valor.replace(/[^A-Za-z0-9_-]/g, '');

/**
 * Converte o nome para o formato aceito nos templates (`^[a-z0-9-]+$`):
 * letras maiúsculas viram minúsculas e `_` vira `-`.
 */
export const normalizarNome = (valor: string): string =>
  filtrarCaracteres(valor).toLowerCase().replace(/_/g, '-');
