import { filtrarCaracteres, normalizarNome } from './normalizarNome';

describe('filtrarCaracteres', () => {
  it('mantém letras, números, hífen e underline', () => {
    expect(filtrarCaracteres('Meu_Projeto-2')).toBe('Meu_Projeto-2');
  });

  it('remove espaços', () => {
    expect(filtrarCaracteres('meu projeto')).toBe('meuprojeto');
  });

  it('remove letras acentuadas e cedilha', () => {
    expect(filtrarCaracteres('ação-única')).toBe('ao-nica');
  });

  it('remove símbolos', () => {
    expect(filtrarCaracteres('ipva!@#$%&*()+=.,/\\:;?{}[]~^`´"\'')).toBe('ipva');
  });
});

describe('normalizarNome', () => {
  it('converte maiúsculas em minúsculas', () => {
    expect(normalizarNome('IPVA-Projeto')).toBe('ipva-projeto');
  });

  it('converte underline em hífen', () => {
    expect(normalizarNome('ipva_projeto_novo')).toBe('ipva-projeto-novo');
  });

  it('converte maiúsculas e underline juntos', () => {
    expect(normalizarNome('Meu_Projeto_2')).toBe('meu-projeto-2');
  });

  it('mantém valores que já estão no formato certo', () => {
    expect(normalizarNome('ipva-projeto')).toBe('ipva-projeto');
  });

  it('sempre gera um valor aceito pela regra dos templates', () => {
    const regraDoTemplate = /^[a-z0-9-]+$/;
    for (const entrada of ['Meu Projeto', 'Ação_1', 'A!B@C', 'x_Y-z 9']) {
      expect(normalizarNome(entrada)).toMatch(regraDoTemplate);
    }
  });
});
