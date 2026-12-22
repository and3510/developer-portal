import { createBackend } from '@backstage/backend-defaults';
import { timeActionModule } from '../../../plugins/scaffolder/actions/timeActionModule';

const backend = createBackend();

backend.add(import('@backstage/plugin-app-backend'));

// scaffolder plugin
backend.add(import('@backstage/plugin-scaffolder-backend'));
// Ação util:calculate-time (usada com o campo TimerField nos templates)
backend.add(timeActionModule);
// Ações publish:github e github:* (criar repositório e fazer push nos templates)
backend.add(import('@backstage/plugin-scaffolder-backend-module-github'));

// auth plugin
backend.add(import('@backstage/plugin-auth-backend'));
// See https://backstage.io/docs/auth/guest/provider
backend.add(import('@backstage/plugin-auth-backend-module-guest-provider'));

// catalog plugin
backend.add(import('@backstage/plugin-catalog-backend'));
backend.add(
  import('@backstage/plugin-catalog-backend-module-scaffolder-entity-model'),
);

// See https://backstage.io/docs/features/software-catalog/configuration#subscribing-to-catalog-errors
backend.add(import('@backstage/plugin-catalog-backend-module-logs'));

// permission plugin
backend.add(import('@backstage/plugin-permission-backend'));
// Política própria: tudo liberado, exceto cancelar tarefas de outras pessoas
backend.add(import('./modules/permissionPolicy'));

// signals: usado pelo SignalsDisplay do frontend e pelo log ao vivo das tarefas
backend.add(import('@backstage/plugin-signals-backend'));

backend.start();
