import {
  createUnifiedTheme,
  PageTheme,
  palettes,
  pageTheme as defaultPageThemes,
} from '@backstage/theme';

/**
 * Tema inspirado no GitHub (cores do Primer), com variantes clara e escura.
 *
 * O layout também foge do padrão do Backstage: barra superior com abas em vez
 * de menu lateral, conteúdo centralizado (ver components/Root) e cabeçalhos de
 * página discretos, sem faixa colorida.
 */
export type AppPalette = {
  canvas: string; // fundo das páginas
  subtle: string; // barra superior, cabeçalhos de tabela, botões
  inset: string; // campos e áreas rebaixadas
  border: string;
  borderMuted: string;
  fg: string;
  fgMuted: string;
  accent: string; // links, foco, seleção
  success: string; // botão principal (verde)
  successHover: string;
  successFg: string;
  underline: string; // aba ativa
  neutralMuted: string; // hover de itens e contadores
};

export const lightColors: AppPalette = {
  canvas: '#ffffff',
  subtle: '#f6f8fa',
  inset: '#f6f8fa',
  border: '#d1d9e0',
  borderMuted: '#d1d9e0b3',
  fg: '#1f2328',
  fgMuted: '#59636e',
  accent: '#0969da',
  success: '#1f883d',
  successHover: '#1c8139',
  successFg: '#ffffff',
  underline: '#fd8c73',
  neutralMuted: '#818b981f',
};

export const darkColors: AppPalette = {
  canvas: '#0d1117',
  subtle: '#151b23',
  inset: '#010409',
  border: '#3d444d',
  borderMuted: '#3d444db3',
  fg: '#f0f6fc',
  fgMuted: '#9198a1',
  accent: '#4493f8',
  success: '#238636',
  successHover: '#29903b',
  successFg: '#ffffff',
  underline: '#f78166',
  neutralMuted: '#656c7633',
};

export const appName = 'Portal Dev';
export const appCopyright = `© ${new Date().getFullYear()} Portal do desenvolvedor`;

/** Largura máxima do conteúdo, como nas páginas do GitHub. */
export const CONTENT_MAX_WIDTH = 1280;

const fontFamily =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"';

const RADIUS = 6;

// Cabeçalho de página sem fundo colorido: só o título sobre o fundo da página.
const plainHeader = (c: AppPalette): PageTheme => ({
  colors: [c.canvas, c.canvas],
  shape: 'none',
  backgroundImage: 'none',
  fontColor: c.fg,
});

const allPages = (page: PageTheme): Record<string, PageTheme> =>
  Object.fromEntries(Object.keys(defaultPageThemes).map(key => [key, page]));

const components = (c: AppPalette) => ({
  MuiCssBaseline: {
    styleOverrides: {
      body: { backgroundColor: c.canvas },
    },
  },
  // Página: rola junto com o documento e fica centralizada (estilo GitHub).
  BackstagePage: {
    styleOverrides: {
      root: {
        height: 'auto',
        minHeight: 0,
        overflowY: 'visible',
        width: '100%',
        maxWidth: CONTENT_MAX_WIDTH,
        margin: '0 auto',
      },
    },
  },
  BackstageHeader: {
    styleOverrides: {
      header: ({ theme }: any) => ({
        padding: theme.spacing(3, 4, 2),
        boxShadow: 'none',
        background: 'none',
        borderBottom: `1px solid ${c.border}`,
        [theme.breakpoints.down('sm')]: { padding: theme.spacing(2) },
      }),
      title: {
        fontSize: '1.5rem',
        fontWeight: 600,
        lineHeight: 1.25,
      },
      subtitle: { marginTop: 4, color: c.fgMuted, opacity: 1, fontSize: 14 },
      type: {
        textTransform: 'none',
        fontSize: 14,
        color: c.fgMuted,
        opacity: 1,
      },
      breadcrumb: { color: c.fgMuted, fontSize: 14 },
    },
  },
  BackstageHeaderLabel: {
    styleOverrides: {
      label: { color: c.fgMuted },
      value: { color: c.fg },
    },
  },
  // Abas com sublinhado (UnderlineNav do GitHub).
  BackstageHeaderTabs: {
    styleOverrides: {
      tabsWrapper: ({ theme }: any) => ({
        backgroundColor: 'transparent',
        padding: theme.spacing(0, 3),
        borderBottom: `1px solid ${c.border}`,
      }),
      defaultTab: ({ theme }: any) => ({
        textTransform: 'none',
        fontSize: 14,
        fontWeight: 400,
        minWidth: 0,
        padding: theme.spacing(1.5, 1),
        margin: theme.spacing(0, 0.5),
        color: c.fg,
      }),
      selected: { fontWeight: 600 },
      tabRoot: {
        '&:hover': { backgroundColor: 'transparent' },
        '&:hover > span': { backgroundColor: c.neutralMuted },
        '& > span': { borderRadius: RADIUS, padding: '2px 8px' },
      },
    },
  },
  MuiTabs: {
    styleOverrides: {
      indicator: {
        height: 2,
        borderRadius: RADIUS,
        backgroundColor: `${c.underline} !important`,
      },
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        textTransform: 'none',
        letterSpacing: 'normal',
        fontSize: 14,
      },
    },
  },
  // Tabelas: cabeçalho sem caixa alta, sobre fundo cinza claro.
  BackstageTableHeader: {
    styleOverrides: {
      header: {
        textTransform: 'none',
        fontSize: 12,
        fontWeight: 600,
        color: c.fgMuted,
        backgroundColor: c.subtle,
        borderTop: 'none',
        borderBottom: `1px solid ${c.border}`,
      },
    },
  },
  BackstageIconLinkVertical: {
    styleOverrides: {
      label: { textTransform: 'none', letterSpacing: 'normal', fontSize: 12 },
    },
  },
  // Seletores simples (ex.: categorias do scaffolder).
  BackstageSelectInputBase: {
    styleOverrides: {
      input: {
        backgroundColor: c.inset,
        border: `1px solid ${c.border}`,
        borderRadius: RADIUS,
        fontSize: 14,
      },
    },
  },
  // Caixa "Pessoal / Minha organização" (aparece na tela Criar).
  CatalogReactUserListPicker: {
    styleOverrides: {
      root: {
        backgroundColor: 'transparent',
        border: `1px solid ${c.border}`,
        borderRadius: RADIUS,
      },
      title: { textTransform: 'none', fontSize: 12, color: c.fgMuted },
    },
  },
  BackstageContent: {
    styleOverrides: {
      root: ({ theme }: any) => ({
        padding: theme.spacing(3, 4),
        [theme.breakpoints.down('sm')]: { padding: theme.spacing(2) },
      }),
    },
  },
  BackstageContentHeader: {
    styleOverrides: {
      container: { marginBottom: 16 },
      title: { fontSize: 20, fontWeight: 600 },
    },
  },
  BackstageAutocomplete: {
    styleOverrides: {
      label: { '& > span': { whiteSpace: 'nowrap' } },
    },
  },
  BackstageInfoCard: {
    styleOverrides: {
      header: {
        padding: '12px 16px',
        backgroundColor: c.subtle,
        borderBottom: `1px solid ${c.border}`,
      },
      headerTitle: { fontSize: 14, fontWeight: 600 },
    },
  },
  BackstageTableToolbar: {
    styleOverrides: {
      root: { padding: '12px 16px' },
      title: {
        fontSize: 16,
        fontWeight: 600,
        '& *': { fontSize: 16, fontWeight: 600 },
      },
    },
  },
  // Superfícies planas, borda de 1px e cantos de 6px (como os "Box" do GitHub).
  MuiPaper: {
    styleOverrides: {
      rounded: { borderRadius: RADIUS },
      elevation1: { boxShadow: 'none', border: `1px solid ${c.border}` },
      elevation2: { boxShadow: 'none', border: `1px solid ${c.border}` },
      elevation8: {
        boxShadow: '0 8px 24px rgba(66, 74, 83, 0.2)',
        border: `1px solid ${c.border}`,
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: RADIUS,
        boxShadow: 'none',
        border: `1px solid ${c.border}`,
      },
    },
  },
  MuiDivider: {
    styleOverrides: {
      root: { backgroundColor: c.border },
    },
  },
  // Botões: cinza com borda por padrão, verde para a ação principal.
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: {
        textTransform: 'none' as const,
        fontWeight: 500,
        fontSize: 14,
        borderRadius: RADIUS,
        padding: '4px 16px',
        minHeight: 32,
      },
      contained: {
        boxShadow: 'none',
        color: c.fg,
        backgroundColor: c.subtle,
        border: `1px solid ${c.border}`,
        '&:hover': { backgroundColor: c.neutralMuted, boxShadow: 'none' },
      },
      containedPrimary: {
        color: c.successFg,
        backgroundColor: c.success,
        border: '1px solid rgba(31, 35, 40, 0.15)',
        '&:hover': { backgroundColor: c.successHover },
      },
      outlined: {
        padding: '4px 16px',
        color: c.fg,
        backgroundColor: c.subtle,
        borderColor: c.border,
        '&:hover': { backgroundColor: c.neutralMuted },
      },
      outlinedPrimary: {
        color: c.accent,
        borderColor: c.border,
        '&:hover': { borderColor: c.accent, backgroundColor: c.subtle },
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 999,
        height: 22,
        fontSize: 12,
        fontWeight: 500,
        backgroundColor: 'transparent',
        border: `1px solid ${c.border}`,
        color: c.fgMuted,
      },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: RADIUS,
        backgroundColor: c.inset,
        '&$focused $notchedOutline': {
          borderColor: c.accent,
          borderWidth: 2,
        },
      },
      notchedOutline: { borderColor: c.border },
    },
  },
  MuiInputBase: {
    styleOverrides: {
      root: { fontSize: 14 },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: { borderBottom: `1px solid ${c.borderMuted}`, fontSize: 14 },
      head: {
        textTransform: 'none',
        fontWeight: 600,
        fontSize: 12,
        color: c.fgMuted,
        backgroundColor: c.subtle,
      },
    },
  },
  MuiTableRow: {
    styleOverrides: {
      hover: { '&:hover': { backgroundColor: `${c.subtle} !important` } },
    },
  },
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        fontSize: 12,
        borderRadius: RADIUS,
        backgroundColor: '#25292e',
        color: '#ffffff',
      },
    },
  },
});

const palette = (base: any, c: AppPalette) => ({
  ...base,
  primary: { main: c.accent },
  secondary: { main: c.success },
  background: { default: c.canvas, paper: c.canvas },
  text: { primary: c.fg, secondary: c.fgMuted },
  divider: c.border,
  link: c.accent,
  linkHover: c.accent,
  navigation: {
    ...base.navigation,
    background: c.subtle,
    indicator: c.underline,
    color: c.fg,
    selectedColor: c.fg,
    navItem: { hoverBackground: c.neutralMuted },
    submenu: { background: c.subtle },
  },
  tabbar: { indicator: c.underline },
  pinSidebarButton: { icon: c.fg, background: c.subtle },
});

export const appLightTheme = createUnifiedTheme({
  fontFamily,
  palette: palette(palettes.light, lightColors),
  defaultPageTheme: 'home',
  pageTheme: allPages(plainHeader(lightColors)),
  components: components(lightColors) as any,
});

export const appDarkTheme = createUnifiedTheme({
  fontFamily,
  palette: palette(palettes.dark, darkColors),
  defaultPageTheme: 'home',
  pageTheme: allPages(plainHeader(darkColors)),
  components: components(darkColors) as any,
});

/** Paleta do tema ativo, para componentes próprios (barra superior, rodapé...). */
export const appPalette = (theme: { palette: { type: string } }) =>
  theme.palette.type === 'dark' ? darkColors : lightColors;
