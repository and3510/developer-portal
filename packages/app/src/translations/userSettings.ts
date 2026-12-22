import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { userSettingsTranslationRef } from '@backstage/plugin-user-settings';

export const userSettingsPtBR = createTranslationMessages({
  ref: userSettingsTranslationRef,
  messages: {
    'languageToggle.title': 'Idioma',
    'languageToggle.description': 'Altere o idioma',
    'languageToggle.select': 'Selecionar idioma {{language}}',
    'themeToggle.title': 'Tema',
    'themeToggle.description': 'Altere o tema',
    'themeToggle.select': 'Selecionar {{theme}}',
    'themeToggle.selectAuto': 'Selecionar tema automático',
    'themeToggle.names.light': 'Claro',
    'themeToggle.names.dark': 'Escuro',
    'themeToggle.names.auto': 'Automático',
    'signOutMenu.title': 'Sair',
    'signOutMenu.moreIconTitle': 'mais',
    'pinToggle.title': 'Fixar menu lateral',
    'pinToggle.description': 'Impede que o menu lateral seja recolhido',
    'pinToggle.switchTitles.unpin': 'Desafixar menu lateral',
    'pinToggle.switchTitles.pin': 'Fixar menu lateral',
    'pinToggle.ariaLabelTitle': 'Botão para fixar o menu lateral',
    'identityCard.title': 'Identidade no Backstage',
    'identityCard.noIdentityTitle': 'Sem identidade no Backstage',
    'identityCard.userEntity': 'Entidade de usuário',
    'identityCard.ownershipEntities': 'Entidades de propriedade',
    'defaultProviderSettings.description':
      'Fornece autenticação para as APIs e identidades de {{provider}}',
    'emptyProviders.title': 'Nenhum provedor de autenticação',
    'emptyProviders.description':
      'Você pode adicionar provedores de autenticação ao Backstage para se autenticar com eles.',
    'emptyProviders.action.title':
      'Abra o app-config.yaml e faça as alterações destacadas abaixo:',
    'emptyProviders.action.readMoreButtonTitle': 'Saiba mais',
    'providerSettingsItem.title.signIn': 'Entrar em {{title}}',
    'providerSettingsItem.title.signOut': 'Sair de {{title}}',
    'providerSettingsItem.buttonTitle.signIn': 'Entrar',
    'providerSettingsItem.buttonTitle.signOut': 'Sair',
    'authProviders.title': 'Provedores disponíveis',
    'defaultSettingsPage.tabsTitle.general': 'Geral',
    'defaultSettingsPage.tabsTitle.authProviders': 'Provedores de autenticação',
    'defaultSettingsPage.tabsTitle.featureFlags': 'Recursos experimentais',
    'featureFlags.title': 'Recursos experimentais',
    'featureFlags.description':
      'Recarregue a página após ativar ou desativar um recurso',
    'featureFlags.emptyFlags.title': 'Nenhum recurso experimental',
    'featureFlags.emptyFlags.description':
      'Recursos experimentais (feature flags) permitem que plugins registrem funcionalidades opcionais para os usuários ativarem, por exemplo para testes A/B manuais.',
    'featureFlags.emptyFlags.action.title':
      'Veja abaixo um exemplo de como adicionar um recurso experimental:',
    'featureFlags.emptyFlags.action.readMoreButtonTitle': 'Saiba mais',
    'featureFlags.filterTitle': 'Filtrar',
    'featureFlags.clearFilter': 'Limpar filtro',
    'featureFlags.flagItem.title.disable': 'Desativar',
    'featureFlags.flagItem.title.enable': 'Ativar',
    'featureFlags.flagItem.subtitle.registeredInApplication':
      'Registrado na aplicação',
    'featureFlags.flagItem.subtitle.registeredInPlugin':
      'Registrado no plugin {{pluginId}}',
    'settingsLayout.title': 'Configurações',
    sidebarTitle: 'Configurações',
    'profileCard.title': 'Perfil',
    'appearanceCard.title': 'Aparência',
  },
});
