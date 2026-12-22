import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { catalogGraphTranslationRef } from '@backstage/plugin-catalog-graph';

export const catalogGraphPtBR = createTranslationMessages({
  ref: catalogGraphTranslationRef,
  messages: {
    'catalogGraphCard.title': 'Relações',
    'catalogGraphCard.deepLinkTitle': 'Ver grafo',
    'catalogGraphPage.title': 'Grafo do catálogo',
    'catalogGraphPage.filterToggleButtonTitle': 'Filtros',
    'catalogGraphPage.supportButtonDescription':
      'Comece a acompanhar seu componente adicionando-o ao catálogo de software.',
    'catalogGraphPage.simplifiedSwitchLabel': 'Simplificado',
    'catalogGraphPage.mergeRelationsSwitchLabel': 'Mesclar relações',
    'catalogGraphPage.zoomOutDescription':
      'Use o gesto de pinça e o zoom para navegar no diagrama. Clique para mudar o nó ativo; Shift + clique para abrir a entidade.',
    'catalogGraphPage.curveFilter.title': 'Curva',
    'catalogGraphPage.curveFilter.curveMonotoneX': 'Monótona X',
    'catalogGraphPage.curveFilter.curveStepBefore': 'Degrau',
    'catalogGraphPage.directionFilter.title': 'Direção',
    'catalogGraphPage.directionFilter.leftToRight': 'Da esquerda para a direita',
    'catalogGraphPage.directionFilter.rightToLeft': 'Da direita para a esquerda',
    'catalogGraphPage.directionFilter.topToBottom': 'De cima para baixo',
    'catalogGraphPage.directionFilter.bottomToTop': 'De baixo para cima',
    'catalogGraphPage.maxDepthFilter.title': 'Profundidade máxima',
    'catalogGraphPage.maxDepthFilter.inputPlaceholder': '∞ Infinita',
    'catalogGraphPage.maxDepthFilter.clearButtonAriaLabel':
      'limpar profundidade máxima',
    'catalogGraphPage.selectedKindsFilter.title': 'Tipos',
    'catalogGraphPage.selectedRelationsFilter.title': 'Relações',
  },
});
