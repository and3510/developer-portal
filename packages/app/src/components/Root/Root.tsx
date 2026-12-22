import { PropsWithChildren, useEffect, useState, MouseEvent } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { makeStyles, useTheme } from '@material-ui/core/styles';
import IconButton from '@material-ui/core/IconButton';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import Divider from '@material-ui/core/Divider';
import Tooltip from '@material-ui/core/Tooltip';
import AppsIcon from '@material-ui/icons/AppsOutlined';
import AddBoxIcon from '@material-ui/icons/AddBoxOutlined';
import MapIcon from '@material-ui/icons/AccountTreeOutlined';
import TasksIcon from '@material-ui/icons/PlaylistAddCheck';
import SettingsIcon from '@material-ui/icons/SettingsOutlined';
import AddIcon from '@material-ui/icons/Add';
import ArrowDropDownIcon from '@material-ui/icons/ArrowDropDown';
import DarkIcon from '@material-ui/icons/Brightness2Outlined';
import LightIcon from '@material-ui/icons/WbSunnyOutlined';
import {
  appThemeApiRef,
  identityApiRef,
  useApi,
} from '@backstage/core-plugin-api';
import {
  UserSettingsSignInAvatar,
  useUserProfile,
} from '@backstage/plugin-user-settings';
import LogoIcon from './LogoIcon';
import {
  appCopyright,
  appName,
  appPalette,
  CONTENT_MAX_WIDTH,
} from '../../theme/appTheme';

/*
 * Estrutura da aplicação no estilo GitHub:
 *
 *   ┌───────────────────────────────────────────────┐
 *   │ logo  Portal Dev                 [+] ☾ (avatar)│  barra superior
 *   │ Catálogo  Mapa  Criar  Tarefas  Configurações  │  abas com sublinhado
 *   ├───────────────────────────────────────────────┤
 *   │            conteúdo centralizado               │
 *   ├───────────────────────────────────────────────┤
 *   │                   rodapé                       │
 *   └───────────────────────────────────────────────┘
 */

type NavItem = {
  label: string;
  to: string;
  icon: typeof AppsIcon;
  isActive: (path: string) => boolean;
};

const navItems: NavItem[] = [
  {
    label: 'Catálogo',
    to: '/catalog',
    icon: AppsIcon,
    isActive: p =>
      p === '/' ||
      p.startsWith('/catalog') ||
      p.startsWith('/catalog-import') ||
      p.startsWith('/catalog-graph'),
  },
  {
    label: 'Mapa',
    to: '/mapa',
    icon: MapIcon,
    isActive: p => p.startsWith('/mapa'),
  },
  {
    label: 'Criar',
    to: '/create',
    icon: AddBoxIcon,
    isActive: p => p.startsWith('/create') && !p.startsWith('/create/tasks'),
  },
  {
    label: 'Tarefas',
    to: '/create/tasks',
    icon: TasksIcon,
    isActive: p => p.startsWith('/create/tasks'),
  },
  {
    label: 'Configurações',
    to: '/settings',
    icon: SettingsIcon,
    isActive: p => p.startsWith('/settings'),
  },
];

const useStyles = makeStyles(theme => {
  const c = appPalette(theme);
  return {
    shell: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: c.canvas,
    },
    header: {
      position: 'sticky',
      top: 0,
      zIndex: theme.zIndex.appBar,
      backgroundColor: theme.palette.type === 'dark' ? c.inset : c.subtle,
      borderBottom: `1px solid ${c.border}`,
      padding: theme.spacing(2, 2, 0),
      [theme.breakpoints.up('md')]: { padding: theme.spacing(2, 4, 0) },
    },
    topRow: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1.5),
      height: 32,
    },
    brand: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1.5),
      color: c.fg,
      textDecoration: 'none',
      fontWeight: 600,
      fontSize: 16,
      '&:hover': { textDecoration: 'none' },
    },
    brandSlash: { color: c.fgMuted, fontWeight: 400 },
    section: { fontWeight: 400 },
    spacer: { flex: 1 },
    iconButton: {
      width: 32,
      height: 32,
      padding: 0,
      borderRadius: 6,
      border: `1px solid ${c.border}`,
      color: c.fgMuted,
      '&:hover': { backgroundColor: c.neutralMuted, color: c.fg },
      '& svg': { fontSize: 18 },
    },
    createButton: {
      width: 'auto',
      padding: theme.spacing(0, 0.5, 0, 0.75),
      gap: 0,
    },
    avatarButton: {
      padding: 0,
      borderRadius: '50%',
    },
    nav: {
      display: 'flex',
      gap: theme.spacing(1),
      marginTop: theme.spacing(1),
      overflowX: 'auto',
      scrollbarWidth: 'none',
      '&::-webkit-scrollbar': { display: 'none' },
    },
    navLink: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      padding: theme.spacing(1, 0, 1.25),
      color: c.fg,
      textDecoration: 'none',
      fontSize: 14,
      whiteSpace: 'nowrap',
      '&:hover': { textDecoration: 'none' },
      '&:hover $navInner': { backgroundColor: c.neutralMuted },
    },
    navInner: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),
      padding: theme.spacing(0.5, 1),
      borderRadius: 6,
      '& svg': { fontSize: 16, color: c.fgMuted },
    },
    navActive: {
      fontWeight: 600,
      '&::after': {
        content: '""',
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: -1,
        height: 2,
        borderRadius: 6,
        backgroundColor: c.underline,
      },
      '& svg': { color: c.fg },
    },
    main: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0,
    },
    footer: {
      width: '100%',
      maxWidth: CONTENT_MAX_WIDTH,
      margin: '0 auto',
      padding: theme.spacing(5, 4),
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: theme.spacing(2),
      color: c.fgMuted,
      fontSize: 12,
      borderTop: `1px solid ${c.border}`,
      '@media print': { display: 'none' },
    },
    footerBrand: {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1),
    },
    footerLinks: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: theme.spacing(2),
      marginLeft: 'auto',
      '& a': { color: c.accent, textDecoration: 'none' },
      '& a:hover': { textDecoration: 'underline' },
    },
    menuHeader: {
      padding: theme.spacing(1, 2),
      fontSize: 14,
      color: c.fgMuted,
      '& strong': { color: c.fg },
    },
    menuItem: { fontSize: 14, minHeight: 32 },
  };
});

/** Alterna entre os temas claro e escuro. */
const ThemeToggle = ({ className }: { className: string }) => {
  const appThemeApi = useApi(appThemeApiRef);
  const isDark = useTheme().palette.type === 'dark';
  const label = isDark ? 'Usar tema claro' : 'Usar tema escuro';
  return (
    <Tooltip title={label}>
      <IconButton
        className={className}
        aria-label={label}
        onClick={() =>
          appThemeApi.setActiveThemeId(isDark ? 'app-light' : 'app-dark')
        }
      >
        {isDark ? <LightIcon /> : <DarkIcon />}
      </IconButton>
    </Tooltip>
  );
};

/** Botão "+" com atalhos de criação, como no GitHub. */
const CreateMenu = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const go = (to: string) => {
    setAnchor(null);
    navigate(to);
  };
  return (
    <>
      <Tooltip title="Criar…">
        <IconButton
          className={`${classes.iconButton} ${classes.createButton}`}
          aria-label="Criar…"
          onClick={(e: MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)}
        >
          <AddIcon />
          <ArrowDropDownIcon />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        getContentAnchorEl={null}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem className={classes.menuItem} onClick={() => go('/create')}>
          Novo componente a partir de template
        </MenuItem>
        <MenuItem
          className={classes.menuItem}
          onClick={() => go('/catalog-import')}
        >
          Registrar componente existente
        </MenuItem>
      </Menu>
    </>
  );
};

/** Avatar com o menu do usuário. */
const UserMenu = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const identityApi = useApi(identityApiRef);
  const { displayName } = useUserProfile();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  return (
    <>
      <IconButton
        className={classes.avatarButton}
        aria-label="Menu do usuário"
        onClick={(e: MouseEvent<HTMLElement>) => setAnchor(e.currentTarget)}
      >
        <UserSettingsSignInAvatar size={32} />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        getContentAnchorEl={null}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <div className={classes.menuHeader}>
          Conectado como <strong>{displayName}</strong>
        </div>
        <Divider />
        <MenuItem
          className={classes.menuItem}
          onClick={() => {
            setAnchor(null);
            navigate('/settings');
          }}
        >
          Configurações
        </MenuItem>
        <MenuItem
          className={classes.menuItem}
          onClick={() => {
            setAnchor(null);
            identityApi.signOut();
          }}
        >
          Sair
        </MenuItem>
      </Menu>
    </>
  );
};

const AppHeader = () => {
  const classes = useStyles();
  const theme = useTheme();
  const c = appPalette(theme);
  const { pathname } = useLocation();
  const active = navItems.find(item => item.isActive(pathname));

  return (
    <header className={classes.header}>
      <div className={classes.topRow}>
        <RouterLink to="/" className={classes.brand} aria-label="Início">
          <LogoIcon size={32} color={c.fg} background={c.canvas} />
          <span>
            {appName}
            {active && (
              <>
                <span className={classes.brandSlash}> / </span>
                <span className={classes.section}>{active.label}</span>
              </>
            )}
          </span>
        </RouterLink>
        <div className={classes.spacer} />
        <CreateMenu />
        <ThemeToggle className={classes.iconButton} />
        <UserMenu />
      </div>
      <nav className={classes.nav} aria-label="Navegação principal">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = item === active;
          return (
            <RouterLink
              key={item.to}
              to={item.to}
              className={`${classes.navLink} ${
                isActive ? classes.navActive : ''
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={classes.navInner}>
                <Icon />
                {item.label}
              </span>
            </RouterLink>
          );
        })}
      </nav>
    </header>
  );
};

const Footer = () => {
  const classes = useStyles();
  const theme = useTheme();
  const c = appPalette(theme);
  return (
    <footer className={classes.footer}>
      <span className={classes.footerBrand}>
        <LogoIcon size={20} color={c.fgMuted} background={c.canvas} />
        {appCopyright}
      </span>
      <span className={classes.footerLinks}>
        <RouterLink to="/catalog">Catálogo</RouterLink>
        <RouterLink to="/mapa">Mapa</RouterLink>
        <RouterLink to="/create">Criar</RouterLink>
        <RouterLink to="/create/tasks">Tarefas</RouterLink>
        <RouterLink to="/settings">Configurações</RouterLink>
      </span>
    </footer>
  );
};

export const Root = ({ children }: PropsWithChildren<{}>) => {
  const classes = useStyles();
  const { pathname } = useLocation();

  // Volta ao topo ao trocar de página (a página agora rola com o documento).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={classes.shell}>
      <AppHeader />
      <div className={classes.main}>{children}</div>
      <Footer />
    </div>
  );
};
