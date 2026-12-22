import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { scaffolderTranslationRef } from '@backstage/plugin-scaffolder';

const noInfo = 'Nenhuma informação para exibir';
const ownerDescription = 'Responsável pelo componente';
const entityFromCatalog = 'Uma entidade do catálogo';

export const scaffolderPtBR = createTranslationMessages({
  ref: scaffolderTranslationRef,
  messages: {
    'aboutCard.launchTemplate': 'Usar template',
    'actionsPage.title': 'Ações instaladas',
    'actionsPage.pageTitle': 'Criar novo componente',
    'actionsPage.subtitle': 'Todas as ações instaladas',
    'actionsPage.content.emptyState.title': noInfo,
    'actionsPage.content.emptyState.description':
      'Não há ações instaladas ou houve um problema de comunicação com o backend.',
    'actionsPage.content.searchFieldPlaceholder': 'Pesquisar uma ação',
    'actionsPage.action.input': 'Entrada',
    'actionsPage.action.output': 'Saída',
    'actionsPage.action.examples': 'Exemplos',
    'fields.entityNamePicker.title': 'Nome',
    'fields.entityNamePicker.description': 'Nome único do componente',
    'fields.entityPicker.title': 'Entidade',
    'fields.entityPicker.description': entityFromCatalog,
    'fields.entityTagsPicker.title': 'Tags',
    'fields.entityTagsPicker.description':
      "Adicione as tags relevantes; pressione 'Enter' para incluir cada uma. Formato válido: [a-z0-9+#] separados por [-], com no máximo 63 caracteres",
    'fields.multiEntityPicker.title': 'Entidade',
    'fields.multiEntityPicker.description': entityFromCatalog,
    'fields.myGroupsPicker.title': 'Entidade',
    'fields.myGroupsPicker.description': entityFromCatalog,
    'fields.ownedEntityPicker.title': 'Entidade',
    'fields.ownedEntityPicker.description': entityFromCatalog,
    'fields.ownerPicker.title': 'Responsável',
    'fields.ownerPicker.description': ownerDescription,
    'fields.azureRepoPicker.organization.title': 'Organização',
    'fields.azureRepoPicker.organization.description':
      'Organização à qual o repositório pertencerá',
    'fields.azureRepoPicker.project.title': 'Projeto',
    'fields.azureRepoPicker.project.description':
      'Projeto ao qual o repositório pertencerá',
    'fields.bitbucketRepoPicker.workspaces.title': 'Workspaces permitidos',
    'fields.bitbucketRepoPicker.workspaces.inputTitle': 'Workspaces',
    'fields.bitbucketRepoPicker.workspaces.description':
      'Workspace ao qual o repositório pertencerá',
    'fields.bitbucketRepoPicker.project.title': 'Projetos permitidos',
    'fields.bitbucketRepoPicker.project.inputTitle': 'Projetos',
    'fields.bitbucketRepoPicker.project.description':
      'Projeto ao qual o repositório pertencerá',
    'fields.gerritRepoPicker.owner.title': 'Responsável',
    'fields.gerritRepoPicker.owner.description': 'Responsável pelo projeto (opcional)',
    'fields.gerritRepoPicker.parent.title': 'Pai',
    'fields.gerritRepoPicker.parent.description':
      'Projeto pai ao qual o repositório pertencerá',
    'fields.giteaRepoPicker.owner.title': 'Responsáveis disponíveis',
    'fields.giteaRepoPicker.owner.inputTitle': 'Responsável',
    'fields.giteaRepoPicker.owner.description':
      'Namespace do Gitea ao qual o repositório pertencerá. Pode ser uma organização, grupo, subgrupo, usuário ou projeto.',
    'fields.githubRepoPicker.owner.title': 'Responsáveis disponíveis',
    'fields.githubRepoPicker.owner.inputTitle': 'Responsável',
    'fields.githubRepoPicker.owner.description':
      'Organização, usuário ou projeto ao qual o repositório pertencerá',
    'fields.gitlabRepoPicker.owner.title': 'Responsáveis disponíveis',
    'fields.gitlabRepoPicker.owner.inputTitle': 'Responsável',
    'fields.gitlabRepoPicker.owner.description':
      'Namespace do GitLab ao qual o repositório pertencerá. Pode ser uma organização, grupo, subgrupo, usuário ou projeto.',
    'fields.repoUrlPicker.host.title': 'Host',
    'fields.repoUrlPicker.host.description': 'Host onde o repositório será criado',
    'fields.repoUrlPicker.repository.title': 'Repositórios disponíveis',
    'fields.repoUrlPicker.repository.inputTitle': 'Repositório',
    'fields.repoUrlPicker.repository.description': 'Nome do repositório',
    'fields.repoOwnerPicker.title': 'Responsável',
    'fields.repoOwnerPicker.description': 'Responsável pelo repositório',
    'listTaskPage.title': 'Tarefas dos templates',
    'listTaskPage.pageTitle': 'Tarefas dos templates',
    'listTaskPage.subtitle': 'Todas as tarefas iniciadas',
    'listTaskPage.content.emptyState.title': noInfo,
    'listTaskPage.content.emptyState.description':
      'Não há tarefas ou houve um problema de comunicação com o backend.',
    'listTaskPage.content.tableTitle': 'Tarefas',
    'listTaskPage.content.tableCell.taskID': 'ID da tarefa',
    'listTaskPage.content.tableCell.template': 'Template',
    'listTaskPage.content.tableCell.created': 'Criada em',
    'listTaskPage.content.tableCell.owner': 'Responsável',
    'listTaskPage.content.tableCell.status': 'Status',
    'ownerListPicker.title': 'Responsável pela tarefa',
    'ownerListPicker.options.owned': 'Minhas',
    'ownerListPicker.options.all': 'Todas',
    'ongoingTask.title': 'Execução de',
    'ongoingTask.pageTitle.hasTemplateName': 'Execução de {{templateName}}',
    'ongoingTask.pageTitle.noTemplateName': 'Execução do scaffolder',
    'ongoingTask.subtitle': 'Tarefa {{taskId}}',
    'ongoingTask.cancelButtonTitle': 'Cancelar',
    'ongoingTask.retryButtonTitle': 'Tentar novamente',
    'ongoingTask.startOverButtonTitle': 'Recomeçar',
    'ongoingTask.hideLogsButtonTitle': 'Ocultar logs',
    'ongoingTask.showLogsButtonTitle': 'Mostrar logs',
    'ongoingTask.contextMenu.moreOptions': 'Mais opções',
    'ongoingTask.contextMenu.hideLogs': 'Ocultar logs',
    'ongoingTask.contextMenu.showLogs': 'Mostrar logs',
    'ongoingTask.contextMenu.hideButtonBar': 'Ocultar barra de botões',
    'ongoingTask.contextMenu.retry': 'Tentar novamente',
    'ongoingTask.contextMenu.showButtonBar': 'Mostrar barra de botões',
    'ongoingTask.contextMenu.startOver': 'Recomeçar',
    'ongoingTask.contextMenu.cancel': 'Cancelar',
    'templateEditorForm.stepper.emptyText':
      'O template não tem parâmetros para pré-visualizar.',
    'renderSchema.tableCell.name': 'Nome',
    'renderSchema.tableCell.title': 'Título',
    'renderSchema.tableCell.description': 'Descrição',
    'renderSchema.tableCell.type': 'Tipo',
    'renderSchema.tableCell.value': 'Valor',
    'renderSchema.undefined': 'Nenhum schema definido',
    'templatingExtensions.title': 'Extensões de template',
    'templatingExtensions.pageTitle': 'Extensões de template',
    'templatingExtensions.subtitle': 'Todas as extensões de template disponíveis',
    'templatingExtensions.content.emptyState.title': noInfo,
    'templatingExtensions.content.emptyState.description':
      'Não há extensões de template disponíveis ou houve um problema de comunicação com o backend.',
    'templatingExtensions.content.searchFieldPlaceholder': 'Pesquisar uma extensão',
    'templatingExtensions.content.filters.title': 'Filtros',
    'templatingExtensions.content.filters.notAvailable':
      'Não há filtros de template definidos.',
    'templatingExtensions.content.filters.metadataAbsent':
      'Metadados do filtro indisponíveis',
    'templatingExtensions.content.filters.schema.input': 'Entrada',
    'templatingExtensions.content.filters.schema.arguments': 'Argumentos',
    'templatingExtensions.content.filters.schema.output': 'Saída',
    'templatingExtensions.content.filters.examples': 'Exemplos',
    'templatingExtensions.content.functions.title': 'Funções',
    'templatingExtensions.content.functions.notAvailable':
      'Não há funções globais de template definidas.',
    'templatingExtensions.content.functions.metadataAbsent':
      'Metadados da função indisponíveis',
    'templatingExtensions.content.functions.schema.arguments': 'Argumentos',
    'templatingExtensions.content.functions.schema.output': 'Saída',
    'templatingExtensions.content.functions.examples': 'Exemplos',
    'templatingExtensions.content.values.title': 'Valores',
    'templatingExtensions.content.values.notAvailable':
      'Não há valores globais de template definidos.',
    'templateTypePicker.title': 'Categorias',
    'templateIntroPage.title': 'Gerenciar templates',
    'templateIntroPage.subtitle':
      'Edite, pré-visualize e teste templates, formulários e campos personalizados',
    'templateFormPage.title': 'Editor de templates',
    'templateFormPage.subtitle': 'Edite, pré-visualize e teste formulários de templates',
    'templateCustomFieldPage.title': 'Explorador de campos personalizados',
    'templateCustomFieldPage.subtitle':
      'Edite, pré-visualize e teste campos personalizados',
    'templateEditorPage.title': 'Editor de templates',
    'templateEditorPage.subtitle':
      'Edite, pré-visualize e teste templates e seus formulários',
    'templateEditorPage.dryRunResults.title': 'Resultados da simulação',
    'templateEditorPage.dryRunResultsList.title': 'Resultado {{resultId}}',
    'templateEditorPage.dryRunResultsList.downloadButtonTitle': 'Baixar como .zip',
    'templateEditorPage.dryRunResultsList.deleteButtonTitle': 'Excluir resultado',
    'templateEditorPage.dryRunResultsView.tab.files': 'Arquivos',
    'templateEditorPage.dryRunResultsView.tab.log': 'Log',
    'templateEditorPage.dryRunResultsView.tab.output': 'Saída',
    'templateEditorPage.taskStatusStepper.skippedStepTitle': 'Ignorada',
    'templateEditorPage.customFieldExplorer.selectFieldLabel':
      'Escolha a extensão de campo personalizado',
    'templateEditorPage.customFieldExplorer.fieldForm.title': 'Opções do campo',
    'templateEditorPage.customFieldExplorer.fieldForm.applyButtonTitle': 'Aplicar',
    'templateEditorPage.customFieldExplorer.fieldPreview.title':
      'Pré-visualização do campo',
    'templateEditorPage.customFieldExplorer.preview.title': 'Spec do template',
    'templateEditorPage.templateEditorBrowser.closeConfirmMessage':
      'Tem certeza? As alterações não salvas serão perdidas',
    'templateEditorPage.templateEditorBrowser.saveIconTooltip':
      'Salvar todos os arquivos',
    'templateEditorPage.templateEditorBrowser.reloadIconTooltip':
      'Recarregar diretório',
    'templateEditorPage.templateEditorBrowser.closeIconTooltip': 'Fechar diretório',
    'templateEditorPage.templateEditorIntro.title':
      'Comece escolhendo uma das opções abaixo',
    'templateEditorPage.templateEditorIntro.loadLocal.title':
      'Abrir diretório de template',
    'templateEditorPage.templateEditorIntro.loadLocal.description':
      'Abra um diretório de template local para editar e testar a execução do seu próprio template.',
    'templateEditorPage.templateEditorIntro.loadLocal.unsupportedTooltip':
      'Disponível apenas em alguns navegadores baseados no Chromium, com a página aberta via HTTPS',
    'templateEditorPage.templateEditorIntro.createLocal.title': 'Criar novo template',
    'templateEditorPage.templateEditorIntro.createLocal.description':
      'Crie um diretório de template local para editar e testar a execução do seu próprio template.',
    'templateEditorPage.templateEditorIntro.createLocal.unsupportedTooltip':
      'Disponível apenas em alguns navegadores baseados no Chromium, com a página aberta via HTTPS',
    'templateEditorPage.templateEditorIntro.formEditor.title':
      'Área de testes de formulários',
    'templateEditorPage.templateEditorIntro.formEditor.description':
      'Pré-visualize e edite o formulário de um template, usando um exemplo ou carregando um template do catálogo.',
    'templateEditorPage.templateEditorIntro.fieldExplorer.title':
      'Explorador de campos personalizados',
    'templateEditorPage.templateEditorIntro.fieldExplorer.description':
      'Veja e teste as extensões de campo personalizado instaladas.',
    'templateEditorPage.templateEditorTextArea.saveIconTooltip': 'Salvar arquivo',
    'templateEditorPage.templateEditorTextArea.refreshIconTooltip':
      'Recarregar arquivo',
    'templateEditorPage.templateEditorTextArea.emptyStateParagraph':
      'Selecione uma ação no menu Arquivo.',
    'templateEditorPage.templateFormPreviewer.title': 'Carregar template existente',
    'templateListPage.title': 'Criar novo componente',
    'templateListPage.subtitle':
      'Crie novos componentes de software usando os templates padrão da organização',
    'templateListPage.pageTitle': 'Criar novo componente',
    'templateListPage.templateGroups.defaultTitle': 'Templates',
    'templateListPage.templateGroups.otherTitle': 'Outros templates',
    'templateListPage.contentHeader.registerExistingButtonTitle':
      'Registrar componente existente',
    'templateListPage.contentHeader.supportButtonTitle':
      'Crie novos componentes de software usando templates padrão. Cada template cria um tipo de componente (serviços, sites, documentação...).',
    'templateListPage.additionalLinksForEntity.viewTechDocsTitle': 'Ver TechDocs',
    'templateWizardPage.title': 'Criar novo componente',
    'templateWizardPage.subtitle':
      'Crie novos componentes de software usando os templates padrão da organização',
    'templateWizardPage.pageTitle': 'Criar novo componente',
    'templateWizardPage.templateWithTitle': 'Criar {{templateTitle}}',
    'templateWizardPage.pageContextMenu.editConfigurationTitle':
      'Editar configuração',
    'templateEditorToolbar.customFieldExplorerTooltip':
      'Explorador de campos personalizados',
    'templateEditorToolbar.installedActionsDocumentationTooltip':
      'Documentação das ações instaladas',
    'templateEditorToolbar.templatingExtensionsDocumentationTooltip':
      'Documentação das extensões de template',
    'templateEditorToolbar.addToCatalogButton': 'Publicar',
    'templateEditorToolbar.addToCatalogDialogTitle': 'Publicar alterações',
    'templateEditorToolbar.addToCatalogDialogContent.stepsIntroduction':
      'Siga as instruções abaixo para criar ou atualizar um template:',
    'templateEditorToolbar.addToCatalogDialogContent.stepsListItems':
      'Salve os arquivos do template em um diretório local\nAbra um merge request em um repositório git novo ou existente\nSe o template já existir, as alterações aparecerão no catálogo assim que o merge request for aceito\nSe for um template novo, siga a documentação abaixo para registrar o repositório no catálogo',
    'templateEditorToolbar.addToCatalogDialogActions.documentationButton':
      'Ir para a documentação',
    'templateEditorToolbarFileMenu.button': 'Arquivo',
    'templateEditorToolbarFileMenu.options.openDirectory':
      'Abrir diretório de template',
    'templateEditorToolbarFileMenu.options.createDirectory':
      'Criar diretório de template',
    'templateEditorToolbarFileMenu.options.closeEditor':
      'Fechar editor de templates',
    'templateEditorToolbarTemplatesMenu.button': 'Templates',
    'featuredTemplatesWidget.scrollPreviousButtonTitle': 'Templates anteriores',
    'featuredTemplatesWidget.scrollNextButtonTitle': 'Próximos templates',
    'featuredTemplatesWidget.errorMessage': 'Não foi possível carregar os templates.',
    'featuredTemplatesWidget.errorRetryButtonTitle': 'Tentar novamente',
    'featuredTemplatesWidget.emptyMessage': 'No momento não há templates para exibir.',
    'featuredTemplatesWidget.emptyBrowseAllButtonTitle': 'Ver todos os templates',
  },
});
