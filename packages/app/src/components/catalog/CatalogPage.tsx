import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import ButtonBase from '@material-ui/core/ButtonBase';
import { Content, Header, Page } from '@backstage/core-components';
import { identityApiRef, useApi } from '@backstage/core-plugin-api';
import {
  EntityKindPicker,
  EntityLifecyclePicker,
  EntityListProvider,
  EntityOwnerPicker,
  EntityTagPicker,
  EntityTypePicker,
  EntityUserFilter,
  useEntityList,
  useStarredEntities,
} from '@backstage/plugin-catalog-react';
import { CatalogTable } from '@backstage/plugin-catalog';
import { appPalette } from '../../theme/appTheme';

/*
 * Catálogo no estilo das listas do GitHub: título com ações à direita,
 * filtros em uma barra horizontal acima da lista e a tabela ocupando toda a
 * largura (em vez da coluna de filtros à esquerda do Backstage).
 */

const useStyles = makeStyles(theme => {
  const c = appPalette(theme);
  return {
    actions: { display: 'flex', gap: theme.spacing(1) },
    toolbar: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-end',
      gap: theme.spacing(2),
      marginBottom: theme.spacing(2),
    },
    segmented: {
      display: 'inline-flex',
      padding: 2,
      borderRadius: 6,
      backgroundColor: c.subtle,
      border: `1px solid ${c.border}`,
      height: 40,
      // Alinha com a base dos campos de filtro, que têm margem inferior.
      marginBottom: theme.spacing(2),
    },
    segment: {
      padding: theme.spacing(0, 1.75),
      borderRadius: 5,
      fontSize: 14,
      color: c.fg,
      border: '1px solid transparent',
      '&:hover': { backgroundColor: c.neutralMuted },
    },
    segmentActive: {
      fontWeight: 600,
      backgroundColor: c.canvas,
      borderColor: c.border,
      '&:hover': { backgroundColor: c.canvas },
    },
    filters: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: theme.spacing(1.5),
      flex: 1,
      justifyContent: 'flex-end',
      // Cada seletor do Backstage vem em uma caixa com margem inferior própria.
      '& > *': { width: 180 },
    },
  };
});

type ListMode = 'all' | 'owned' | 'starred';

const modes: { id: ListMode; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'owned', label: 'Meus' },
  { id: 'starred', label: 'Favoritos' },
];

/** Alternância Todos / Meus / Favoritos (substitui a caixa "Pessoal"). */
const OwnershipSegmentedControl = () => {
  const classes = useStyles();
  const identityApi = useApi(identityApiRef);
  const { updateFilters } = useEntityList();
  const { starredEntities } = useStarredEntities();
  const [mode, setMode] = useState<ListMode>('all');
  const [ownershipRefs, setOwnershipRefs] = useState<string[]>();

  useEffect(() => {
    identityApi
      .getBackstageIdentity()
      .then(identity => setOwnershipRefs(identity.ownershipEntityRefs));
  }, [identityApi]);

  useEffect(() => {
    if (mode === 'owned') {
      if (ownershipRefs) {
        updateFilters({ user: EntityUserFilter.owned(ownershipRefs) });
      }
    } else if (mode === 'starred') {
      updateFilters({
        user: EntityUserFilter.starred(Array.from(starredEntities)),
      });
    } else {
      updateFilters({ user: EntityUserFilter.all() });
    }
  }, [mode, ownershipRefs, starredEntities, updateFilters]);

  return (
    <div className={classes.segmented} role="group" aria-label="Mostrar">
      {modes.map(m => (
        <ButtonBase
          key={m.id}
          className={`${classes.segment} ${
            mode === m.id ? classes.segmentActive : ''
          }`}
          aria-pressed={mode === m.id}
          onClick={() => setMode(m.id)}
        >
          {m.label}
        </ButtonBase>
      ))}
    </div>
  );
};

export const CatalogPage = () => {
  const classes = useStyles();
  return (
    <EntityListProvider>
      <Page themeId="home">
        <Header
          title="Catálogo"
          subtitle="Serviços, sites, bibliotecas e APIs da organização"
        >
          <div className={classes.actions}>
            <Button
              variant="outlined"
              component={RouterLink}
              to="/catalog-import"
            >
              Registrar existente
            </Button>
            <Button
              variant="contained"
              color="primary"
              component={RouterLink}
              to="/create"
            >
              Novo
            </Button>
          </div>
        </Header>
        <Content>
          <div className={classes.toolbar}>
            <OwnershipSegmentedControl />
            <div className={classes.filters}>
              <EntityKindPicker initialFilter="component" />
              <EntityTypePicker />
              <EntityOwnerPicker />
              <EntityLifecyclePicker />
              <EntityTagPicker />
            </div>
          </div>
          <CatalogTable />
        </Content>
      </Page>
    </EntityListProvider>
  );
};
