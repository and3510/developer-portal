import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { catalogReactTranslationRef } from '@backstage/plugin-catalog-react';

export const catalogReactPtBR = createTranslationMessages({
  ref: catalogReactTranslationRef,
  messages: {
    'catalogFilter.title': 'Filtros',
    'catalogFilter.buttonTitle': 'Filtros',
    'entityKindPicker.title': 'Tipo de entidade',
    'entityKindPicker.errorMessage': 'Falha ao carregar os tipos de entidade',
    'entityLifecyclePicker.title': 'Ciclo de vida',
    'entityNamespacePicker.title': 'Namespace',
    'entityOwnerPicker.title': 'Responsável',
    'entityProcessingStatusPicker.title': 'Processamento',
    'entityTagPicker.title': 'Tags',
    'entityPeekAheadPopover.title': 'Abra a entidade para ver todas as tags.',
    'entityPeekAheadPopover.emailCardAction.title':
      'Enviar e-mail para {{email}}',
    'entityPeekAheadPopover.emailCardAction.ariaLabel': 'E-mail',
    'entityPeekAheadPopover.entityCardActionsTitle': 'Mostrar detalhes',
    'entitySearchBar.placeholder': 'Pesquisar',
    'entityTypePicker.title': 'Tipo',
    'entityTypePicker.errorMessage': 'Falha ao carregar os tipos',
    'entityTypePicker.optionAllTitle': 'todos',
    'favoriteEntity.addToFavorites': 'Adicionar aos favoritos',
    'favoriteEntity.removeFromFavorites': 'Remover dos favoritos',
    'inspectEntityDialog.title': 'Inspetor de entidade',
    'inspectEntityDialog.closeButtonTitle': 'Fechar',
    'inspectEntityDialog.ancestryPage.title': 'Ancestralidade',
    'inspectEntityDialog.ancestryPage.description':
      'Esta é a ancestralidade da entidade atual, ou seja, a(s) cadeia(s) de entidades até a atual, em que {{processorsLink}} entidades filhas que levaram à existência da atual. Observe que este mecanismo é totalmente diferente das relações.',
    'inspectEntityDialog.ancestryPage.processorsLink': 'processadores emitiram',
    'inspectEntityDialog.colocatedPage.title': 'Mesma origem',
    'inspectEntityDialog.colocatedPage.description':
      'Estas são as entidades que vieram da mesma fonte de dados que esta (por exemplo, do mesmo arquivo YAML) ou da mesma origem (por exemplo, a URL registrada originalmente).',
    'inspectEntityDialog.colocatedPage.alertNoLocation':
      'A entidade não tem informação de localização.',
    'inspectEntityDialog.colocatedPage.alertNoEntity':
      'Não há outras entidades nesta localização.',
    'inspectEntityDialog.colocatedPage.locationHeader': 'Na mesma localização',
    'inspectEntityDialog.colocatedPage.originHeader': 'Na mesma origem',
    'inspectEntityDialog.colocatedPage.entityListAriaLabel':
      'Entidades da mesma origem',
    'inspectEntityDialog.jsonPage.title': 'Entidade em JSON',
    'inspectEntityDialog.jsonPage.description':
      'Estes são os dados brutos da entidade, como recebidos do catálogo, em formato JSON.',
    'inspectEntityDialog.overviewPage.title': 'Visão geral',
    'inspectEntityDialog.overviewPage.relation.title': 'Relações',
    'inspectEntityDialog.overviewPage.status.title': 'Status',
    'inspectEntityDialog.overviewPage.identity.title': 'Identidade',
    'inspectEntityDialog.overviewPage.metadata.title': 'Metadados',
    'inspectEntityDialog.overviewPage.annotations': 'Anotações',
    'inspectEntityDialog.overviewPage.labels': 'Rótulos',
    'inspectEntityDialog.overviewPage.tags': 'Tags',
    'inspectEntityDialog.overviewPage.copyAriaLabel': 'Copiar {{label}}',
    'inspectEntityDialog.overviewPage.copiedStatus': 'Copiado',
    'inspectEntityDialog.overviewPage.helpLinkAriaLabel': 'Saiba mais',
    'inspectEntityDialog.yamlPage.title': 'Entidade em YAML',
    'inspectEntityDialog.yamlPage.description':
      'Estes são os dados brutos da entidade, como recebidos do catálogo, em formato YAML.',
    'inspectEntityDialog.tabNames.overview': 'Visão geral',
    'inspectEntityDialog.tabNames.ancestry': 'Ancestralidade',
    'inspectEntityDialog.tabNames.colocated': 'Mesma origem',
    'inspectEntityDialog.tabNames.json': 'JSON bruto',
    'inspectEntityDialog.tabNames.yaml': 'YAML bruto',
    'inspectEntityDialog.tabsAriaLabel': 'Opções do inspetor',
    'unregisterEntityDialog.title':
      'Tem certeza de que deseja cancelar o registro desta entidade?',
    'unregisterEntityDialog.cancelButtonTitle': 'Cancelar',
    'unregisterEntityDialog.deleteButtonTitle': 'Excluir entidade',
    'unregisterEntityDialog.deleteEntitySuccessMessage':
      'Entidade {{entityName}} removida',
    'unregisterEntityDialog.bootstrapState.title':
      'Não é possível cancelar o registro desta entidade, pois ela vem de uma configuração protegida do portal (localização "{{location}}"). Se acredita que isso é um erro, entre em contato com o responsável pelo {{appTitle}}.',
    'unregisterEntityDialog.bootstrapState.advancedDescription':
      'Você pode excluir a própria entidade do catálogo. Faça isso apenas se souber que o arquivo do catálogo foi apagado ou movido da localização de origem. Caso contrário, a entidade reaparecerá na próxima atualização do catálogo.',
    'unregisterEntityDialog.bootstrapState.advancedOptions': 'Opções avançadas',
    'unregisterEntityDialog.onlyDeleteStateTitle':
      'Esta entidade não parece vir de uma localização registrada. Por isso, a única opção é excluí-la do catálogo.',
    'unregisterEntityDialog.unregisterState.title':
      'Esta ação cancelará o registro das seguintes entidades:',
    'unregisterEntityDialog.unregisterState.subTitle': 'Localizadas em:',
    'unregisterEntityDialog.unregisterState.description':
      'Para desfazer, basta registrar a entidade novamente no {{appTitle}}.',
    'unregisterEntityDialog.unregisterState.unregisterButtonTitle':
      'Cancelar registro da localização',
    'unregisterEntityDialog.unregisterState.advancedOptions':
      'Opções avançadas',
    'unregisterEntityDialog.unregisterState.advancedDescription':
      'Você também pode excluir a própria entidade do catálogo. Faça isso apenas se souber que o arquivo do catálogo foi apagado ou movido da localização de origem. Caso contrário, a entidade reaparecerá na próxima atualização do catálogo.',
    'unregisterEntityDialog.errorStateTitle':
      'Erro interno: estado desconhecido',
    'userListPicker.defaultOrgName': 'Empresa',
    'userListPicker.personalFilter.title': 'Pessoal',
    'userListPicker.personalFilter.ownedLabel': 'Meus',
    'userListPicker.personalFilter.starredLabel': 'Favoritos',
    'userListPicker.orgFilterAllLabel': 'Todos',
    'entityTableColumnTitle.name': 'Nome',
    'entityTableColumnTitle.system': 'Sistema',
    'entityTableColumnTitle.owner': 'Responsável',
    'entityTableColumnTitle.type': 'Tipo',
    'entityTableColumnTitle.lifecycle': 'Ciclo de vida',
    'entityTableColumnTitle.namespace': 'Namespace',
    'entityTableColumnTitle.description': 'Descrição',
    'entityTableColumnTitle.tags': 'Tags',
    'entityTableColumnTitle.targets': 'Alvos',
    'entityTableColumnTitle.title': 'Título',
    'entityTableColumnTitle.label': 'Rótulo',
    'entityTableColumnTitle.domain': 'Domínio',
    'entityRelationCard.emptyHelpLinkTitle': 'Saiba como alterar isto.',
    'missingAnnotationEmptyState.title': 'Anotação ausente',
    'missingAnnotationEmptyState.readMore': 'Saiba mais',
    'missingAnnotationEmptyState.annotationYaml':
      'Adicione a anotação ao YAML de {{entityKind}}, como no exemplo destacado abaixo:',
    'missingAnnotationEmptyState.generateDescription_one':
      'A anotação {{annotations}} está ausente. Adicione-a em {{entityKind}} para habilitar esta ferramenta.',
    'missingAnnotationEmptyState.generateDescription_other':
      'As anotações {{annotations}} estão ausentes. Adicione-as em {{entityKind}} para habilitar esta ferramenta.',
  },
});
