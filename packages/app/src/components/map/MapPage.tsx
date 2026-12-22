import { MouseEvent, useEffect, useMemo, useState } from 'react';
import {
  Link as RouterLink,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import { makeStyles } from '@material-ui/core/styles';
import ButtonBase from '@material-ui/core/ButtonBase';
import Button from '@material-ui/core/Button';
import InputBase from '@material-ui/core/InputBase';
import SearchIcon from '@material-ui/icons/Search';
import CloseIcon from '@material-ui/icons/Close';
import {
  Content,
  Header,
  Page,
  Progress,
  ResponseErrorPanel,
} from '@backstage/core-components';
import { useApi, useRouteRef } from '@backstage/core-plugin-api';
import {
  Entity,
  parseEntityRef,
  stringifyEntityRef,
} from '@backstage/catalog-model';
import { catalogApiRef, entityRouteRef } from '@backstage/plugin-catalog-react';
import {
  Direction,
  EntityEdge,
  EntityNode,
  EntityRelationsGraph,
} from '@backstage/plugin-catalog-graph';
import { appPalette } from '../../theme/appTheme';

/*
 * Mapa de aplicações: todas as aplicações e como elas se ligam.
 *
 * - Sem foco: mostra todas as aplicações e as ligações diretas entre elas.
 * - Clicar numa aplicação (lista ou grafo) foca o mapa nela e mostra só o que
 *   está ligado a ela, até a profundidade escolhida. Shift+clique no grafo
 *   abre a página da aplicação no catálogo.
 * - O foco fica na URL (?foco=...), para compartilhar o link.
 *
 * As ligações vêm do catalog-info.yaml de cada aplicação (system, dependsOn,
 * providesApis, consumesApis).
 */

type KindFilter = {
  id: string;
  label: string;
  kinds: string[];
  relations: string[];
};

// Cada tipo de item que pode aparecer no mapa e as ligações que o trazem.
const kindFilters: KindFilter[] = [
  {
    id: 'component',
    label: 'Aplicações',
    kinds: ['component'],
    relations: ['dependsOn', 'dependencyOf'],
  },
  {
    id: 'api',
    label: 'APIs',
    kinds: ['api'],
    relations: ['providesApi', 'apiProvidedBy', 'consumesApi', 'apiConsumedBy'],
  },
  {
    id: 'resource',
    label: 'Recursos',
    kinds: ['resource'],
    relations: ['dependsOn', 'dependencyOf'],
  },
  {
    id: 'system',
    label: 'Sistemas',
    kinds: ['system'],
    relations: ['partOf', 'hasPart'],
  },
  {
    id: 'group',
    label: 'Times',
    kinds: ['group', 'user'],
    relations: ['ownedBy', 'ownerOf'],
  },
];

const defaultKinds = ['component', 'api', 'resource'];

const depthOptions = [
  { value: 1, label: '1 nível' },
  { value: 2, label: '2 níveis' },
  { value: Number.POSITIVE_INFINITY, label: 'Tudo' },
];

const relationLabels: Record<string, string> = {
  partOf: 'Faz parte de',
  hasPart: 'Contém',
  dependsOn: 'Depende de',
  dependencyOf: 'É usado por',
  providesApi: 'Fornece APIs',
  apiProvidedBy: 'Fornecida por',
  consumesApi: 'Consome APIs',
  apiConsumedBy: 'Consumida por',
  ownedBy: 'Responsável',
};

const kindLabels: Record<string, string> = {
  component: 'aplicação',
  api: 'API',
  resource: 'recurso',
  system: 'sistema',
  group: 'time',
  user: 'pessoa',
};

const useStyles = makeStyles(theme => {
  const c = appPalette(theme);
  const box = {
    border: `1px solid ${c.border}`,
    borderRadius: 6,
    backgroundColor: c.canvas,
  };
  return {
    layout: {
      display: 'grid',
      gridTemplateColumns: '300px minmax(0, 1fr)',
      gap: theme.spacing(3),
      alignItems: 'start',
      [theme.breakpoints.down('sm')]: { gridTemplateColumns: '1fr' },
    },
    sidebar: { ...box, overflow: 'hidden' },
    search: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),
      padding: theme.spacing(1, 1.5),
      borderBottom: `1px solid ${c.border}`,
      backgroundColor: c.subtle,
      '& svg': { fontSize: 18, color: c.fgMuted },
    },
    searchInput: { flex: 1, fontSize: 14 },
    list: {
      maxHeight: 640,
      overflowY: 'auto',
      padding: theme.spacing(0.5, 0),
    },
    groupHeader: {
      width: '100%',
      justifyContent: 'space-between',
      padding: theme.spacing(1, 1.5, 0.5),
      fontSize: 12,
      fontWeight: 600,
      color: c.fgMuted,
      '&:hover': { color: c.accent },
    },
    item: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      padding: theme.spacing(0.75, 1.5, 0.75, 2.5),
      textAlign: 'left',
      fontSize: 14,
      color: c.fg,
      '&:hover': { backgroundColor: c.neutralMuted },
    },
    itemActive: {
      backgroundColor: c.neutralMuted,
      fontWeight: 600,
      boxShadow: `inset 3px 0 0 ${c.accent}`,
    },
    itemMeta: { fontSize: 12, color: c.fgMuted, fontWeight: 400 },
    main: { display: 'flex', flexDirection: 'column', gap: theme.spacing(2) },
    toolbar: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: theme.spacing(2),
    },
    toolbarLabel: { fontSize: 12, color: c.fgMuted, marginRight: 4 },
    chips: { display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' },
    chip: {
      height: 28,
      padding: theme.spacing(0, 1.25),
      borderRadius: 999,
      fontSize: 12,
      border: `1px solid ${c.border}`,
      color: c.fgMuted,
      '&:hover': { backgroundColor: c.neutralMuted },
    },
    chipActive: {
      color: c.fg,
      fontWeight: 600,
      borderColor: c.accent,
      backgroundColor: `${c.accent}1a`,
      '&:hover': { backgroundColor: `${c.accent}26` },
    },
    focusBar: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),
      fontSize: 14,
      color: c.fgMuted,
      '& strong': { color: c.fg },
    },
    clear: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 12,
      color: c.accent,
      '& svg': { fontSize: 14 },
    },
    graphBox: {
      ...box,
      position: 'relative',
      minHeight: 520,
      overflow: 'hidden',
      backgroundColor: c.subtle,
      backgroundImage: `radial-gradient(${c.border} 1px, transparent 1px)`,
      backgroundSize: '16px 16px',
    },
    graph: { minHeight: 520, height: 620 },
    hint: {
      position: 'absolute',
      left: 12,
      bottom: 10,
      fontSize: 12,
      color: c.fgMuted,
      pointerEvents: 'none',
    },
    details: { ...box },
    detailsHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: theme.spacing(2),
      padding: theme.spacing(2),
      borderBottom: `1px solid ${c.border}`,
      backgroundColor: c.subtle,
      borderRadius: '6px 6px 0 0',
    },
    detailsTitle: { margin: 0, fontSize: 16, fontWeight: 600 },
    detailsDescription: { margin: '4px 0 0', fontSize: 14, color: c.fgMuted },
    detailsActions: { display: 'flex', gap: theme.spacing(1), flexShrink: 0 },
    relations: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
      gap: theme.spacing(2),
      padding: theme.spacing(2),
    },
    relationTitle: {
      margin: '0 0 6px',
      fontSize: 12,
      fontWeight: 600,
      color: c.fgMuted,
    },
    relationLink: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      padding: '2px 0',
      fontSize: 14,
      color: c.accent,
      textAlign: 'left',
      '&:hover': { textDecoration: 'underline' },
    },
    empty: { padding: theme.spacing(2), fontSize: 14, color: c.fgMuted },
  };
});

const entityTitle = (e: Entity) => e.metadata.title ?? e.metadata.name;

// Rótulo curto em português para cada seta do grafo (lido da origem ao destino).
const edgeLabels: Record<string, string> = {
  dependsOn: 'depende de',
  dependencyOf: 'é usado por',
  providesApi: 'fornece',
  apiProvidedBy: 'fornecida por',
  consumesApi: 'consome',
  apiConsumedBy: 'consumida por',
  partOf: 'faz parte de',
  hasPart: 'contém',
  ownedBy: 'pertence a',
  ownerOf: 'é dono de',
};

const useEdgeLabelStyles = makeStyles(theme => ({
  label: { fill: appPalette(theme).fgMuted, fontSize: 12 },
}));

const EdgeLabel = ({ edge }: { edge: EntityEdge }) => {
  const classes = useEdgeLabelStyles();
  const relation = edge.relations[0];
  return (
    <text className={classes.label} textAnchor="middle">
      {edgeLabels[relation] ?? relation}
    </text>
  );
};

export const MapPage = () => {
  const classes = useStyles();
  const catalogApi = useApi(catalogApiRef);
  const entityRoute = useRouteRef(entityRouteRef);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [entities, setEntities] = useState<Entity[]>();
  const [error, setError] = useState<Error>();
  const [search, setSearch] = useState('');
  const [kinds, setKinds] = useState<string[]>(defaultKinds);
  const [depth, setDepth] = useState<number>(1);

  const focusRef = searchParams.get('foco') ?? undefined;
  const setFocus = (ref?: string) => {
    const next = new URLSearchParams(searchParams);
    if (ref) next.set('foco', ref);
    else next.delete('foco');
    setSearchParams(next, { replace: true });
  };

  useEffect(() => {
    catalogApi
      .getEntities({
        filter: { kind: ['Component', 'API', 'Resource', 'System'] },
      })
      .then(r => setEntities(r.items))
      .catch(setError);
  }, [catalogApi]);

  const byRef = useMemo(
    () =>
      new Map((entities ?? []).map(e => [stringifyEntityRef(e), e] as const)),
    [entities],
  );

  // Aplicações da lista lateral, agrupadas por sistema.
  const groups = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('pt-BR');
    const apps = (entities ?? []).filter(
      e =>
        e.kind === 'Component' &&
        (!q ||
          entityTitle(e).toLocaleLowerCase('pt-BR').includes(q) ||
          e.metadata.name.includes(q)),
    );
    const map = new Map<string, Entity[]>();
    for (const app of apps) {
      const system = (app.spec?.system as string | undefined) ?? '';
      map.set(system, [...(map.get(system) ?? []), app]);
    }
    return Array.from(map.entries())
      .map(([system, items]) => ({
        systemRef: system
          ? stringifyEntityRef(
              parseEntityRef(system, { defaultKind: 'system' }),
            )
          : undefined,
        items: items.sort((a, b) =>
          entityTitle(a).localeCompare(entityTitle(b)),
        ),
      }))
      .sort((a, b) => (a.systemRef ?? '~').localeCompare(b.systemRef ?? '~'));
  }, [entities, search]);

  // O tipo do item em foco fica sempre visível: focar um sistema sem o filtro
  // "Sistemas" ignoraria as ligações "contém" e mostraria só o próprio sistema.
  const visibleKinds = useMemo(() => {
    const focusKind = focusRef
      ? parseEntityRef(focusRef).kind.toLocaleLowerCase('en-US')
      : undefined;
    return kindFilters.filter(
      k => kinds.includes(k.id) || (focusKind && k.kinds.includes(focusKind)),
    );
  }, [kinds, focusRef]);
  const graphKinds = useMemo(
    () => visibleKinds.flatMap(k => k.kinds),
    [visibleKinds],
  );
  const graphRelations = useMemo(
    () => Array.from(new Set(visibleKinds.flatMap(k => k.relations))),
    [visibleKinds],
  );

  // Raízes do grafo: a aplicação em foco ou todas as aplicações da lista.
  const rootEntityNames = useMemo(() => {
    if (focusRef) return [parseEntityRef(focusRef)];
    return groups
      .flatMap(g => g.items)
      .map(e => parseEntityRef(stringifyEntityRef(e)));
  }, [focusRef, groups]);

  const onNodeClick = (node: EntityNode, event: MouseEvent<unknown>) => {
    const ref = stringifyEntityRef(node.entity);
    if (event.shiftKey) {
      const { kind, namespace, name } = parseEntityRef(ref);
      navigate(entityRoute({ kind, namespace, name }));
      return;
    }
    setFocus(ref);
  };

  const focused = focusRef ? byRef.get(focusRef) : undefined;
  const focusedRelations = useMemo(() => {
    const out = new Map<string, string[]>();
    for (const rel of focused?.relations ?? []) {
      if (!relationLabels[rel.type]) continue;
      out.set(rel.type, [...(out.get(rel.type) ?? []), rel.targetRef]);
    }
    return Object.keys(relationLabels)
      .filter(type => out.has(type))
      .map(type => ({ type, refs: out.get(type)! }));
  }, [focused]);

  const refLabel = (ref: string) => {
    const e = byRef.get(ref);
    const { kind, name } = parseEntityRef(ref);
    return {
      title: e ? entityTitle(e) : name,
      kind: kindLabels[kind.toLocaleLowerCase('en-US')] ?? kind,
    };
  };

  const entityPath = (ref: string) => {
    const { kind, namespace, name } = parseEntityRef(ref);
    return entityRoute({ kind, namespace, name });
  };

  const editUrl = focused?.metadata.annotations?.['backstage.io/edit-url'];

  return (
    <Page themeId="home">
      <Header
        title="Mapa de aplicações"
        subtitle="Clique numa aplicação, na lista ou no grafo, para ver com o que ela se liga"
      />
      <Content>
        {error && <ResponseErrorPanel error={error} />}
        {!entities && !error && <Progress />}
        {entities && (
          <div className={classes.layout}>
            <aside className={classes.sidebar}>
              <div className={classes.search}>
                <SearchIcon />
                <InputBase
                  className={classes.searchInput}
                  placeholder="Buscar aplicação"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  inputProps={{ 'aria-label': 'Buscar aplicação' }}
                />
              </div>
              <div className={classes.list}>
                {groups.length === 0 && (
                  <div className={classes.empty}>
                    Nenhuma aplicação encontrada.
                  </div>
                )}
                {groups.map(group => (
                  <div key={group.systemRef ?? 'sem-sistema'}>
                    {group.systemRef ? (
                      <ButtonBase
                        className={classes.groupHeader}
                        onClick={() => setFocus(group.systemRef)}
                        title="Ver o sistema inteiro no mapa"
                      >
                        <span>{refLabel(group.systemRef).title}</span>
                        <span>{group.items.length}</span>
                      </ButtonBase>
                    ) : (
                      <div className={classes.groupHeader}>Sem sistema</div>
                    )}
                    {group.items.map(app => {
                      const ref = stringifyEntityRef(app);
                      return (
                        <ButtonBase
                          key={ref}
                          className={`${classes.item} ${
                            ref === focusRef ? classes.itemActive : ''
                          }`}
                          onClick={() =>
                            setFocus(ref === focusRef ? undefined : ref)
                          }
                          aria-pressed={ref === focusRef}
                        >
                          {entityTitle(app)}
                          <span className={classes.itemMeta}>
                            {String(app.spec?.type ?? '')}
                          </span>
                        </ButtonBase>
                      );
                    })}
                  </div>
                ))}
              </div>
            </aside>

            <div className={classes.main}>
              <div className={classes.toolbar}>
                <div className={classes.chips}>
                  <span className={classes.toolbarLabel}>Mostrar</span>
                  {kindFilters.map(k => {
                    const active = visibleKinds.includes(k);
                    return (
                      <ButtonBase
                        key={k.id}
                        className={`${classes.chip} ${
                          active ? classes.chipActive : ''
                        }`}
                        aria-pressed={active}
                        onClick={() =>
                          setKinds(prev =>
                            active
                              ? prev.filter(id => id !== k.id)
                              : [...prev, k.id],
                          )
                        }
                      >
                        {k.label}
                      </ButtonBase>
                    );
                  })}
                </div>
                {focusRef && (
                  <div className={classes.chips}>
                    <span className={classes.toolbarLabel}>Profundidade</span>
                    {depthOptions.map(d => (
                      <ButtonBase
                        key={d.label}
                        className={`${classes.chip} ${
                          depth === d.value ? classes.chipActive : ''
                        }`}
                        aria-pressed={depth === d.value}
                        onClick={() => setDepth(d.value)}
                      >
                        {d.label}
                      </ButtonBase>
                    ))}
                  </div>
                )}
              </div>

              <div className={classes.focusBar}>
                {focusRef ? (
                  <>
                    Ligações de <strong>{refLabel(focusRef).title}</strong>
                    <ButtonBase
                      className={classes.clear}
                      onClick={() => setFocus()}
                    >
                      <CloseIcon /> ver todas as aplicações
                    </ButtonBase>
                  </>
                ) : (
                  <>
                    Mostrando <strong>{rootEntityNames.length}</strong>{' '}
                    aplicações e as ligações diretas entre elas
                  </>
                )}
              </div>

              <div className={classes.graphBox}>
                {rootEntityNames.length > 0 ? (
                  <EntityRelationsGraph
                    className={classes.graph}
                    rootEntityNames={rootEntityNames}
                    maxDepth={focusRef ? depth : 1}
                    kinds={graphKinds}
                    relations={graphRelations}
                    mergeRelations
                    unidirectional={false}
                    direction={Direction.LEFT_RIGHT}
                    onNodeClick={onNodeClick}
                    zoom="enabled"
                    curve="curveMonotoneX"
                    showArrowHeads
                    renderLabel={EdgeLabel}
                  />
                ) : (
                  <div className={classes.empty}>Nada para mostrar.</div>
                )}
                <span className={classes.hint}>
                  Clique para focar · Shift+clique abre no catálogo · Role para
                  dar zoom
                </span>
              </div>

              {focusRef && (
                <section className={classes.details} aria-label="Detalhes">
                  <div className={classes.detailsHeader}>
                    <div>
                      <h2 className={classes.detailsTitle}>
                        {refLabel(focusRef).title}{' '}
                        <span className={classes.itemMeta}>
                          {refLabel(focusRef).kind}
                        </span>
                      </h2>
                      {focused?.metadata.description && (
                        <p className={classes.detailsDescription}>
                          {focused.metadata.description}
                        </p>
                      )}
                    </div>
                    <div className={classes.detailsActions}>
                      {editUrl && (
                        <Button
                          variant="outlined"
                          href={editUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Edite system, dependsOn, providesApis e consumesApis no catalog-info.yaml"
                        >
                          Editar ligações
                        </Button>
                      )}
                      <Button
                        variant="outlined"
                        component={RouterLink}
                        to={entityPath(focusRef)}
                      >
                        Abrir no catálogo
                      </Button>
                    </div>
                  </div>
                  {focusedRelations.length === 0 ? (
                    <div className={classes.empty}>
                      Sem ligações. Adicione-as no catalog-info.yaml da
                      aplicação (system, dependsOn, providesApis, consumesApis).
                    </div>
                  ) : (
                    <div className={classes.relations}>
                      {focusedRelations.map(({ type, refs }) => (
                        <div key={type}>
                          <h3 className={classes.relationTitle}>
                            {relationLabels[type]}
                          </h3>
                          {refs.map(ref => (
                            <ButtonBase
                              key={ref}
                              className={classes.relationLink}
                              onClick={() => setFocus(ref)}
                            >
                              {refLabel(ref).title}
                              <span className={classes.itemMeta}>
                                {refLabel(ref).kind}
                              </span>
                            </ButtonBase>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </div>
          </div>
        )}
      </Content>
    </Page>
  );
};
