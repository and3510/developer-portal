import { scaffolderPlugin } from '@backstage/plugin-scaffolder';
import { createScaffolderFieldExtension } from '@backstage/plugin-scaffolder-react';
import { NomeNormalizadoField } from './NomeNormalizadoFieldExtension';

export const NomeNormalizadoFieldExtension = scaffolderPlugin.provide(
  createScaffolderFieldExtension({
    name: 'NomeNormalizado',
    component: NomeNormalizadoField,
  }),
);
