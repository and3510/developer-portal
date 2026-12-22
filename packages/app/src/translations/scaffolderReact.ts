import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { scaffolderReactTranslationRef } from '@backstage/plugin-scaffolder-react';

export const scaffolderReactPtBR = createTranslationMessages({
  ref: scaffolderReactTranslationRef,
  messages: {
    'passwordWidget.content':
      'Este campo não é seguro. Use [`ui:field: Secret`](https://backstage.io/docs/features/software-templates/writing-templates/#using-secrets) em vez de `ui:widget: password`',
    'scaffolderPageContextMenu.moreLabel': 'mais',
    'scaffolderPageContextMenu.createLabel': 'Criar',
    'scaffolderPageContextMenu.editorLabel': 'Gerenciar templates',
    'scaffolderPageContextMenu.actionsLabel': 'Ações instaladas',
    'scaffolderPageContextMenu.tasksLabel': 'Lista de tarefas',
    'scaffolderPageContextMenu.templatingExtensionsLabel':
      'Extensões de template',
    'stepper.backButtonText': 'Voltar',
    'stepper.createButtonText': 'Criar',
    'stepper.reviewButtonText': 'Revisar',
    'stepper.stepIndexLabel': 'Etapa {{index, number}}',
    'stepper.nextButtonText': 'Próximo',
    'templateCategoryPicker.title': 'Categorias',
    'templateCard.noDescription': 'Sem descrição',
    'templateCard.chooseButtonText': 'Escolher',
    'cardHeader.detailBtnTitle': 'Mostrar detalhes do template',
    'templateOutputs.title': 'Saída em texto',
    'workflow.noDescription': 'Sem descrição',
  },
});
