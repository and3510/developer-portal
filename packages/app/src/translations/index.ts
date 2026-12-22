import { catalogPtBR } from './catalog';
import { catalogGraphPtBR } from './catalogGraph';
import { catalogImportPtBR } from './catalogImport';
import { catalogReactPtBR } from './catalogReact';
import { coreComponentsPtBR } from './coreComponents';
import { orgPtBR } from './org';
import { scaffolderPtBR } from './scaffolder';
import { scaffolderReactPtBR } from './scaffolderReact';
import { userSettingsPtBR } from './userSettings';

/**
 * Traduções pt-BR dos textos dos plugins do Backstage.
 *
 * Usa a API oficial de i18n: chaves não traduzidas aparecem em inglês, e o
 * `yarn tsc` acusa se uma atualização do Backstage renomear/remover alguma chave.
 * Para ver as chaves disponíveis, consulte o `*TranslationRef` de cada plugin.
 */
export const ptBRTranslations = [
  coreComponentsPtBR,
  catalogPtBR,
  catalogReactPtBR,
  catalogGraphPtBR,
  catalogImportPtBR,
  orgPtBR,
  scaffolderPtBR,
  scaffolderReactPtBR,
  userSettingsPtBR,
];
