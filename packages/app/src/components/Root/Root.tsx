import { PropsWithChildren } from 'react';
import { makeStyles } from '@material-ui/core';
import HomeIcon from '@material-ui/icons/Home';
import CreateComponentIcon from '@material-ui/icons/AddCircleOutline';
import AssignmentIcon from '@material-ui/icons/Assignment';
import MenuIcon from '@material-ui/icons/Menu';
import LogoFull from './LogoFull';
import LogoIcon from './LogoIcon';
import { appColors, appCopyright } from '../../theme/appTheme';

import {
  Settings as SidebarSettings,
  UserSettingsSignInAvatar,
} from '@backstage/plugin-user-settings';

import {
  Sidebar,
  sidebarConfig,
  SidebarDivider,
  SidebarGroup,
  SidebarItem,
  SidebarPage,
  useSidebarOpenState,
  Link,
} from '@backstage/core-components';

const useSidebarLogoStyles = makeStyles(theme => ({
  root: {
    width: '100%',
    height: 3 * sidebarConfig.logoHeight,
    display: 'flex',
    flexFlow: 'row nowrap',
    alignItems: 'center',
    justifyContent: 'center',
    // Fundo sempre claro: o logo usa a cor principal e some no tema escuro.
    background: '#ffffff',
    borderBottom: `1px solid ${theme.palette.divider}`,
    marginBottom: theme.spacing(1),
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

// Rodapé com o texto de copyright definido em appTheme.ts.
const useFooterStyles = makeStyles(theme => ({
  footer: {
    height: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(0, 2),
    background: appColors.primary,
    color: '#f7f7f7',
    fontSize: '0.8rem',
    textAlign: 'center',
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
    '@media print': {
      display: 'none',
    },
  },
}));

const Footer = () => {
  const classes = useFooterStyles();
  return <footer className={classes.footer}>{appCopyright}</footer>;
};

const SidebarLogo = () => {
  const classes = useSidebarLogoStyles();
  const { isOpen } = useSidebarOpenState();

  return (
    <div className={classes.root}>
      <Link to="/" underline="none" className={classes.link} aria-label="Início">
        {isOpen ? <LogoFull /> : <LogoIcon />}
      </Link>
    </div>
  );
};

export const Root = ({ children }: PropsWithChildren<{}>) => (
  <SidebarPage>
    <Sidebar>
      <SidebarLogo />
      
      <SidebarGroup label="Menu" icon={<MenuIcon />}>
        {/* Catálogo central */}
        <SidebarItem icon={HomeIcon} to="catalog" text="Início" />
        
        {/* Provisionamento e Histórico */}
        <SidebarItem icon={CreateComponentIcon} to="create" text="Criar..." />
        <SidebarItem icon={AssignmentIcon} to="create/tasks" text="Tarefas" />
      </SidebarGroup>
      
      <SidebarDivider />
      
      {/* Configurações do Usuário (Sessão/Tema) */}
      <SidebarGroup
        label="Configurações"
        icon={<UserSettingsSignInAvatar />}
        to="/settings"
      >
        <SidebarSettings />
      </SidebarGroup>
    </Sidebar>
    {children}
    <Footer />
  </SidebarPage>
);