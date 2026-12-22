import { createBackendModule } from '@backstage/backend-plugin-api';
// Removemos o "/alpha" do final da linha abaixo:
import { scaffolderActionsExtensionPoint } from '@backstage/plugin-scaffolder-node'; 
import { createCalculateTimeAction } from './calculateTime';

export const timeActionModule = createBackendModule({
  pluginId: 'scaffolder',
  moduleId: 'custom-time-action',
  register(env) {
    env.registerInit({
      deps: {
        scaffolder: scaffolderActionsExtensionPoint,
      },
      async init({ scaffolder }) {
        scaffolder.addActions(createCalculateTimeAction());
      },
    });
  },
});