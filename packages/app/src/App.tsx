import { Navigate, Route } from 'react-router-dom';
import {
  CatalogEntityPage,
  CatalogIndexPage,
  catalogPlugin,
} from '@backstage/plugin-catalog';
import { ScaffolderPage, scaffolderPlugin } from '@backstage/plugin-scaffolder';
import {
  CatalogImportPage,
  catalogImportPlugin,
} from '@backstage/plugin-catalog-import';
import { RequirePermission } from '@backstage/plugin-permission-react';
import { catalogEntityCreatePermission } from '@backstage/plugin-catalog-common/alpha';
import { ScaffolderFieldExtensions } from '@backstage/plugin-scaffolder-react';
import {
  CatalogGraphPage,
  catalogGraphPlugin,
} from '@backstage/plugin-catalog-graph';
import { apis } from './apis';
import { entityPage } from './components/catalog/EntityPage';
import { Root } from './components/Root';
import { CatalogPage } from './components/catalog/CatalogPage';
import { SettingsPage } from './components/settings/SettingsPage';
import { MapPage } from './components/map/MapPage';

import {
  AlertDisplay,
  OAuthRequestDialog,
  SignInPage,
} from '@backstage/core-components';
import { createApp } from '@backstage/app-defaults';
import { AppRouter, FlatRoutes } from '@backstage/core-app-api';
import { SignalsDisplay } from '@backstage/plugin-signals';

// Campos customizados do Scaffolder
import { TimerFieldExtension } from './components/TimerField';
import { NomeNormalizadoFieldExtension } from './components/NomeNormalizadoField';
import { UnifiedThemeProvider } from '@backstage/theme';
import LightIcon from '@material-ui/icons/WbSunny';
import DarkIcon from '@material-ui/icons/Brightness2';
import { appDarkTheme, appLightTheme } from './theme/appTheme';
import { ptBRTranslations } from './translations';

const app = createApp({
  apis,
  bindRoutes({ bind }) {
    // Mantém apenas a ligação do Catálogo com o Scaffolder
    bind(catalogPlugin.externalRoutes, {
      createComponent: scaffolderPlugin.routes.root,
      createFromTemplate: scaffolderPlugin.routes.selectedTemplate,
    });
    // Botão "Registrar existente" na tela Criar... abre a importação do catálogo.
    bind(scaffolderPlugin.externalRoutes, {
      registerComponent: catalogImportPlugin.routes.importPage,
    });
    bind(catalogGraphPlugin.externalRoutes, {
      catalogEntity: catalogPlugin.routes.catalogEntity,
    });
  },

  // Interface em português por padrão; o inglês continua disponível em
  // Configurações > Aparência > Idioma.
  __experimentalTranslations: {
    defaultLanguage: 'pt-BR',
    availableLanguages: ['pt-BR', 'en'],
    resources: ptBRTranslations,
  },

  themes: [
    {
      id: 'app-light',
      title: 'Claro',
      variant: 'light',
      icon: <LightIcon />,
      Provider: ({ children }) => (
        <UnifiedThemeProvider theme={appLightTheme} children={children} />
      ),
    },
    {
      id: 'app-dark',
      title: 'Escuro',
      variant: 'dark',
      icon: <DarkIcon />,
      Provider: ({ children }) => (
        <UnifiedThemeProvider theme={appDarkTheme} children={children} />
      ),
    },
  ],

  components: {
    SignInPage: props => (
      <SignInPage {...props} auto align="center" providers={['guest']} />
    ),
  },
});

const routes = (
  <FlatRoutes>
    {/* Redirecionamento inicial e Catálogo */}
    <Route path="/" element={<Navigate to="catalog" />} />
    <Route path="/catalog" element={<CatalogIndexPage />}>
      <CatalogPage />
    </Route>
    <Route
      path="/catalog/:namespace/:kind/:name"
      element={<CatalogEntityPage />}
    >
      {entityPage}
    </Route>
    <Route path="/catalog-graph" element={<CatalogGraphPage />} />

    {/* Mapa de aplicações: grafo clicável com as ligações entre elas */}
    <Route path="/mapa" element={<MapPage />} />

    {/* Scaffolder com os campos customizados */}
    <Route path="/create" element={<ScaffolderPage />}>
      <ScaffolderFieldExtensions>
        <TimerFieldExtension />
        <NomeNormalizadoFieldExtension />
      </ScaffolderFieldExtensions>
    </Route>

    {/* Cadastro de projetos existentes (repositório com catalog-info.yaml) */}
    <Route
      path="/catalog-import"
      element={
        <RequirePermission permission={catalogEntityCreatePermission}>
          <CatalogImportPage />
        </RequirePermission>
      }
    />

    {/* Configurações de usuário (necessário para logout/temas) */}
    <Route path="/settings" element={<SettingsPage />} />
  </FlatRoutes>
);

export default app.createRoot(
  <>
    <AlertDisplay />
    <OAuthRequestDialog />
    <SignalsDisplay />
    <AppRouter>
      <Root>{routes}</Root>
    </AppRouter>
  </>,
);
