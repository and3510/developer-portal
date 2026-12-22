import { AuthorizeResult } from '@backstage/plugin-permission-common';
import { catalogEntityDeletePermission } from '@backstage/plugin-catalog-common/alpha';
import {
  taskCancelPermission,
  taskCreatePermission,
  taskReadPermission,
} from '@backstage/plugin-scaffolder-common/alpha';
import { AppPermissionPolicy } from './permissionPolicy';

const policy = new AppPermissionPolicy();

const userQuery = (userEntityRef: string) =>
  ({
    credentials: {
      $$type: '@backstage/BackstageCredentials',
      principal: { type: 'user', userEntityRef },
    },
  } as any);

describe('AppPermissionPolicy', () => {
  it.each([
    ['criar tarefa', taskCreatePermission],
    ['apagar entidade do catálogo', catalogEntityDeletePermission],
  ])('continua liberando %s', async (_, permission) => {
    const decision = await policy.handle(
      { permission } as any,
      userQuery('user:default/anderson.vale'),
    );
    expect(decision).toEqual({ result: AuthorizeResult.ALLOW });
  });

  it('deixa qualquer pessoa logada ler todas as tarefas', async () => {
    const decision = await policy.handle(
      { permission: taskReadPermission } as any,
      userQuery('user:default/outra.pessoa'),
    );
    expect(decision).toEqual({ result: AuthorizeResult.ALLOW });
  });

  it('só deixa cancelar a tarefa de quem a criou', async () => {
    const decision = await policy.handle(
      { permission: taskCancelPermission } as any,
      userQuery('user:default/anderson.vale'),
    );
    expect(decision).toMatchObject({
      result: AuthorizeResult.CONDITIONAL,
      pluginId: 'scaffolder',
      resourceType: 'scaffolder-task',
      conditions: {
        rule: 'IS_TASK_OWNER',
        params: { createdBy: ['user:default/anderson.vale'] },
      },
    });
  });

  it('nega ler tarefa sem um usuário identificado', async () => {
    const decision = await policy.handle({
      permission: taskReadPermission,
    } as any);
    expect(decision).toEqual({ result: AuthorizeResult.DENY });
  });

  it('nega cancelar tarefa sem um usuário identificado', async () => {
    const decision = await policy.handle({
      permission: taskCancelPermission,
    } as any);
    expect(decision).toEqual({ result: AuthorizeResult.DENY });
  });
});
