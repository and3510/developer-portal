import {
  createUnifiedTheme,
  PageTheme,
  palettes,
  pageTheme as defaultPageThemes,
} from '@backstage/theme';

/**
 * Tema da aplicação: cor principal, menu lateral claro, cabeçalho liso e
 * rodapé com copyright. Troque as cores e o texto abaixo pela sua identidade.
 */
export const appColors = {
  primary: '#1f5493',
  primaryDark: '#163b68',
  primaryLight: '#6b9bd2',
  background: '#f7f7f7',
  selected: '#e3f2fd',
  hover: '#bbdefb',
  text: '#2b2b2b',
};

export const appCopyright = `© ${new Date().getFullYear()} — Portal do desenvolvedor`;

// Cabeçalho liso na cor principal, sem as "ondas" coloridas do Backstage.
const flatHeader = (color: string): PageTheme => ({
  colors: [color, color],
  shape: 'none',
  backgroundImage: `linear-gradient(90deg, ${color}, ${color})`,
  fontColor: '#ffffff',
});

// Todas as páginas usam o mesmo cabeçalho (catálogo, scaffolder, configurações...).
const allPagesFlat = (color: string): Record<string, PageTheme> =>
  Object.fromEntries(
    Object.keys(defaultPageThemes).map(key => [key, flatHeader(color)]),
  );

// Componentes comuns aos temas claro e escuro: cabeçalho mais compacto
// (parecido com um AppBar de 64px) e cantos arredondados.
const sharedComponents = {
  BackstageHeader: {
    styleOverrides: {
      header: ({ theme }: any) => ({
        padding: theme.spacing(2, 3),
        boxShadow: 'none',
      }),
      title: ({ theme }: any) => ({
        fontSize: theme.typography.h4.fontSize,
        fontWeight: 600,
      }),
      subtitle: { marginTop: 4 },
    },
  },
  BackstagePage: {
    styleOverrides: {
      // Reserva espaço para o rodapé (ver Root.tsx).
      root: ({ theme }: any) => ({
        [theme.breakpoints.up('sm')]: {
          height: 'calc(100vh - 40px)',
        },
      }),
    },
  },
  // Rótulos dos filtros do catálogo ficam em posição absoluta e quebravam
  // em várias linhas atrás do campo ("Ciclo de vida", "Status de processamento").
  BackstageAutocomplete: {
    styleOverrides: {
      label: { '& > span': { whiteSpace: 'nowrap' } },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: { borderRadius: 8 },
    },
  },
  MuiPaper: {
    styleOverrides: {
      rounded: { borderRadius: 8 },
    },
  },
  MuiButton: {
    styleOverrides: {
      root: { textTransform: 'none' as const, fontWeight: 600 },
    },
  },
};

// Itens do menu: fundo destacado no selecionado  e rótulo
// ocupando a largura disponível (o padrão de 110px corta "Configurações").
const selectedSidebarItem = (background: string) => ({
  BackstageSidebarItem: {
    styleOverrides: {
      selected: { backgroundColor: background },
      label: { width: 'auto', flex: '1 1 auto', minWidth: 0 },
      // Espaço reservado à direita do item, que fica vazio no nosso menu.
      secondaryAction: { '&:empty': { display: 'none' } },
    },
  },
});

export const appLightTheme = createUnifiedTheme({
  palette: {
    ...palettes.light,
    primary: { main: appColors.primary },
    secondary: { main: appColors.primaryLight },
    background: { default: appColors.background, paper: '#ffffff' },
    link: appColors.primary,
    linkHover: appColors.primaryDark,
    navigation: {
      background: '#ffffff',
      indicator: appColors.primary,
      color: appColors.text,
      selectedColor: appColors.primary,
      navItem: { hoverBackground: appColors.selected },
      submenu: { background: '#ffffff' },
    },
    tabbar: { indicator: appColors.primary },
    pinSidebarButton: {
      icon: '#ffffff',
      background: appColors.primary,
    },
  },
  defaultPageTheme: 'home',
  pageTheme: allPagesFlat(appColors.primary),
  components: {
    ...sharedComponents,
    ...selectedSidebarItem(appColors.selected),
  } as any,
});

export const appDarkTheme = createUnifiedTheme({
  palette: {
    ...palettes.dark,
    primary: { main: appColors.primaryLight },
    secondary: { main: appColors.primaryLight },
    link: appColors.primaryLight,
    linkHover: '#9dbde3',
    navigation: {
      ...palettes.dark.navigation,
      indicator: appColors.primaryLight,
      selectedColor: '#ffffff',
    },
    tabbar: { indicator: appColors.primaryLight },
    pinSidebarButton: {
      icon: '#ffffff',
      background: appColors.primary,
    },
  },
  defaultPageTheme: 'home',
  pageTheme: allPagesFlat(appColors.primary),
  components: {
    ...sharedComponents,
    ...selectedSidebarItem('rgba(107, 155, 210, 0.16)'),
  } as any,
});
