import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { orgTranslationRef } from '@backstage/plugin-org';

export const orgPtBR = createTranslationMessages({
  ref: orgTranslationRef,
  messages: {
    'groupProfileCard.groupNotFound': 'Grupo não encontrado',
    'groupProfileCard.editIconButtonTitle': 'Editar metadados',
    'groupProfileCard.refreshIconButtonTitle': 'Agendar atualização da entidade',
    'groupProfileCard.refreshIconButtonAriaLabel': 'Atualizar',
    'groupProfileCard.listItemTitle.entityRef': 'Referência da entidade',
    'groupProfileCard.listItemTitle.email': 'E-mail',
    'groupProfileCard.listItemTitle.parentGroup': 'Grupo pai',
    'groupProfileCard.listItemTitle.childGroups': 'Subgrupos',
    'membersListCard.cardLabel': 'Página do usuário {{memberName}}',
    'membersListCard.title': 'Membros de {{groupName}}',
    'membersListCard.noMembersDescription': 'Este grupo não tem membros.',
    'membersListCard.noSearchResult':
      'Nenhum membro encontrado para "{{searchTerm}}".',
    'membersListCard.aggregateMembersToggle.label': 'Incluir subgrupos',
    'ownershipCard.title': 'Propriedade',
    'ownershipCard.aggregateRelationsToggle.label':
      'Incluir propriedade indireta',
    'userProfileCard.userNotFound': 'Usuário não encontrado',
    'userProfileCard.editIconButtonTitle': 'Editar metadados',
    'userProfileCard.listItemTitle.email': 'E-mail',
    'userProfileCard.listItemTitle.memberOf': 'Membro de',
    'userProfileCard.moreGroupButtonTitle': '...Mais ({{number}})',
    'userProfileCard.allGroupDialog.title': 'Todos os grupos de {{name}}:',
    'userProfileCard.allGroupDialog.closeButtonTitle': 'Fechar',
  },
});
