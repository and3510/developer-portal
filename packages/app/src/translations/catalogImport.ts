import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { catalogImportTranslationRef } from '@backstage/plugin-catalog-import';

// Tela "Registrar componente existente" (/catalog-import). Os textos sobre
// Pull Request/GitHub só aparecem para repositórios do GitHub.
export const catalogImportPtBR = createTranslationMessages({
  ref: catalogImportTranslationRef,
  messages: {
    'buttons.back': 'Voltar',
    'defaultImportPage.headerTitle': 'Registrar componente existente',
    'defaultImportPage.contentHeaderTitle':
      'Comece a acompanhar seu componente no {{appTitle}}',
    'defaultImportPage.supportTitle':
      'Adicione ao catálogo um projeto que não foi criado pelo {{appTitle}}, mas que já tem um catalog-info.yaml.',
    'importInfoCard.title': 'Registrar componente existente',
    'importInfoCard.deepLinkTitle': 'Saiba mais sobre o catálogo de software',
    'importInfoCard.linkDescription':
      'Cole o link do catalog-info.yaml no repositório.',
    'importInfoCard.fileLinkTitle': 'Link do catalog-info.yaml',
    'importInfoCard.examplePrefix': 'Exemplo: ',
    'importInfoCard.fileLinkDescription':
      'Com o link do projeto, o {{appTitle}} usa o catalog-info.yaml da raiz, na branch padrão. Se o arquivo estiver em outra pasta ou branch, cole o link dele. Depois o assistente mostra uma prévia e adiciona ao catálogo.',
    'importInfoCard.exampleDescription':
      'O assistente encontra todos os arquivos {{catalogFilename}} do repositório, mostra uma prévia e adiciona ao catálogo do {{appTitle}}.',
    'importInfoCard.preparePullRequestDescription':
      'Se nenhuma entidade for encontrada, o assistente prepara um Pull Request que adiciona um {{catalogFilename}} de exemplo.',
    'importInfoCard.githubIntegration.label': 'Somente GitHub',
    'importInfoCard.githubIntegration.title': 'Link para um repositório',
    'importStepper.finish.title': 'Concluir',
    'importStepper.singleLocation.title': 'Selecionar locais',
    'importStepper.singleLocation.description': 'Locais encontrados: 1',
    'importStepper.multipleLocations.title': 'Selecionar locais',
    'importStepper.multipleLocations.description':
      'Locais encontrados: {{length, number}}',
    'importStepper.noLocation.title': 'Criar Pull Request',
    'importStepper.noLocation.createPr.detailsTitle':
      'Detalhes do Pull Request',
    'importStepper.noLocation.createPr.titleLabel': 'Título do Pull Request',
    'importStepper.noLocation.createPr.titlePlaceholder':
      'Adiciona os arquivos de descrição do catálogo do portal',
    'importStepper.noLocation.createPr.bodyLabel': 'Descrição do Pull Request',
    'importStepper.noLocation.createPr.bodyPlaceholder':
      'Um texto descritivo (aceita Markdown)',
    'importStepper.noLocation.createPr.configurationTitle':
      'Configuração da entidade',
    'importStepper.noLocation.createPr.componentNameLabel':
      'Nome do componente criado',
    'importStepper.noLocation.createPr.componentNamePlaceholder':
      'meu-componente',
    'importStepper.noLocation.createPr.ownerLoadingText': 'Carregando grupos…',
    'importStepper.noLocation.createPr.ownerHelperText':
      'Escolha um responsável da lista ou informe um grupo ou usuário',
    'importStepper.noLocation.createPr.ownerErrorHelperText':
      'campo obrigatório',
    'importStepper.noLocation.createPr.ownerLabel': 'Responsável',
    'importStepper.noLocation.createPr.ownerPlaceholder': 'meu-grupo',
    'importStepper.noLocation.createPr.codeownersHelperText':
      'ATENÇÃO: pode falhar se não existir um arquivo CODEOWNERS no destino.',
    'importStepper.analyze.title': 'Informar endereço',
    'importStepper.prepare.title': 'Ações de importação',
    'importStepper.prepare.description': 'Opcional',
    'importStepper.review.title': 'Revisar',
    'stepFinishImportLocation.repository.title':
      'O seguinte Pull Request foi aberto: ',
    'stepFinishImportLocation.repository.description':
      'As entidades serão importadas assim que o Pull Request for aceito.',
    'stepFinishImportLocation.locations.new':
      'As seguintes entidades foram adicionadas ao catálogo:',
    'stepFinishImportLocation.locations.backButtonText': 'Registrar outro',
    'stepFinishImportLocation.locations.existing':
      'Foi solicitada a atualização dos seguintes locais:',
    'stepFinishImportLocation.locations.viewButtonText': 'Ver componente',
    'stepFinishImportLocation.backButtonText': 'Registrar outro',
    'stepInitAnalyzeUrl.error.default':
      'Resultado de análise desconhecido ({{type}}). Procure a equipe de suporte.',
    'stepInitAnalyzeUrl.error.url': 'Deve começar com http:// ou https://.',
    'stepInitAnalyzeUrl.error.repository':
      'Não foi possível encontrar entidades neste repositório',
    'stepInitAnalyzeUrl.error.locations':
      'Não há entidades neste endereço. O projeto tem um catalog-info.yaml na raiz?',
    'stepInitAnalyzeUrl.urlHelperText':
      'Link do catalog-info.yaml no repositório',
    'stepInitAnalyzeUrl.nextButtonText': 'Analisar',
    'stepPrepareCreatePullRequest.description':
      'O endereço é de um repositório {{integrationType}}, mas não foi encontrado um {{catalogFilename}}. Use este formulário para abrir um Pull Request que cria o arquivo.',
    'stepPrepareCreatePullRequest.nextButtonText': 'Criar PR',
    'stepPrepareCreatePullRequest.previewPr.title': 'Prévia do Pull Request',
    'stepPrepareCreatePullRequest.previewPr.subheader':
      'Criar um novo Pull Request',
    'stepPrepareCreatePullRequest.previewCatalogInfo.title':
      'Prévia das entidades',
    'stepPrepareSelectLocations.locations.description':
      'Selecione um ou mais locais do seu repositório:',
    'stepPrepareSelectLocations.locations.selectAll': 'Selecionar todos',
    'stepPrepareSelectLocations.nextButtonText': 'Revisar',
    'stepPrepareSelectLocations.existingLocations.description':
      'Estes locais já existem no catálogo:',
    'stepReviewLocation.refresh': 'Atualizar',
    'stepReviewLocation.import': 'Importar',
    'stepReviewLocation.catalog.new':
      'As seguintes entidades serão adicionadas ao catálogo:',
    'stepReviewLocation.catalog.exists': 'Estes locais já existem no catálogo:',
    'stepReviewLocation.prepareResult.title':
      'O seguinte Pull Request foi aberto: ',
    'stepReviewLocation.prepareResult.description':
      'Você já pode importar o local; o {{appTitle}} buscará as entidades assim que o Pull Request for aceito.',
  },
});
