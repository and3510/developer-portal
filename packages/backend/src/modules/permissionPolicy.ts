import { createBackendModule } from '@backstage/backend-plugin-api';
import {
  AuthorizeResult,
  PolicyDecision,
  isPermission,
} from '@backstage/plugin-permission-common';
import {
  PermissionPolicy,
  PolicyQuery,
  PolicyQueryUser,
} from '@backstage/plugin-permission-node';
import { policyExtensionPoint } from '@backstage/plugin-permission-node/alpha';
import {
  taskCancelPermission,
  taskReadPermission,
} from '@backstage/plugin-scaffolder-common/alpha';
import {
  createScaffolderTaskConditionalDecision,
  scaffolderTaskConditions,
} from '@backstage/plugin-scaffolder-backend/alpha';

// Mantém tudo liberado como antes, exceto as tarefas do scaffolder:
// - LER: qualquer pessoa logada vê o histórico de todas as tarefas (filtro "Todas").
//   Atenção: os logs e dados de execução ficam visíveis para todos, então não
//   coloque segredos nos parâmetros dos templates (ver GHSA-g2v8-7jhw-pp8p).
// - CANCELAR: só quem criou a tarefa.
export class AppPermissionPolicy implements PermissionPolicy {
  async handle(
    request: PolicyQuery,
    user?: PolicyQueryUser,
  ): Promise<PolicyDecision> {
    const isTaskRead = isPermission(request.permission, taskReadPermission);
    const isTaskCancel = isPermission(request.permission, taskCancelPermission);
    if (!isTaskRead && !isTaskCancel) {
      return { result: AuthorizeResult.ALLOW };
    }

    const principal = user?.credentials.principal as
      | { type?: string; userEntityRef?: string }
      | undefined;
    if (principal?.type !== 'user' || !principal.userEntityRef) {
      return { result: AuthorizeResult.DENY };
    }
    if (isTaskRead) {
      return { result: AuthorizeResult.ALLOW };
    }
    return createScaffolderTaskConditionalDecision(
      request.permission as typeof taskCancelPermission,
      scaffolderTaskConditions.isTaskOwner({
        createdBy: [principal.userEntityRef],
      }),
    );
  }
}

export default createBackendModule({
  pluginId: 'permission',
  moduleId: 'app-policy',
  register(reg) {
    reg.registerInit({
      deps: { policy: policyExtensionPoint },
      async init({ policy }) {
        policy.setPolicy(new AppPermissionPolicy());
      },
    });
  },
});
