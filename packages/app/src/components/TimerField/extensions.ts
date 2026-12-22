import { scaffolderPlugin } from '@backstage/plugin-scaffolder';
import { createScaffolderFieldExtension } from '@backstage/plugin-scaffolder-react';
import { TimerField } from './TimerFieldExtension';

export const TimerFieldExtension = scaffolderPlugin.provide(
  createScaffolderFieldExtension({
    name: 'TimerField',
    component: TimerField,
  }),
);