import { ReactNode, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import List from '@material-ui/core/List';
import { Content, Header, Page } from '@backstage/core-components';
import {
  UserSettingsIdentityCard,
  UserSettingsLanguageToggle,
  UserSettingsProfileCard,
  UserSettingsThemeToggle,
} from '@backstage/plugin-user-settings';
import { appPalette } from '../../theme/appTheme';

/*
 * Configurações no estilo GitHub: menu de seções à esquerda e conteúdo à
 * direita, em vez das abas e cartões lado a lado do Backstage.
 */

const sections = [
  { id: 'perfil', label: 'Perfil' },
  { id: 'aparencia', label: 'Aparência' },
  { id: 'identidade', label: 'Identidade' },
];

const useStyles = makeStyles(theme => {
  const c = appPalette(theme);
  return {
    layout: {
      display: 'grid',
      gridTemplateColumns: '220px minmax(0, 1fr)',
      gap: theme.spacing(4),
      [theme.breakpoints.down('sm')]: { gridTemplateColumns: '1fr' },
    },
    nav: {
      position: 'sticky',
      top: 120,
      alignSelf: 'start',
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
    },
    navItem: {
      position: 'relative',
      display: 'block',
      padding: theme.spacing(0.75, 1),
      borderRadius: 6,
      fontSize: 14,
      color: c.fg,
      textDecoration: 'none',
      '&:hover': { backgroundColor: c.neutralMuted, textDecoration: 'none' },
    },
    navActive: {
      fontWeight: 600,
      backgroundColor: c.neutralMuted,
      '&::before': {
        content: '""',
        position: 'absolute',
        left: -8,
        top: 6,
        bottom: 6,
        width: 4,
        borderRadius: 6,
        backgroundColor: c.accent,
      },
    },
    sections: {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(5),
    },
    section: {
      scrollMarginTop: 120,
    },
    sectionTitle: {
      margin: theme.spacing(0, 0, 2),
      paddingBottom: theme.spacing(1),
      fontSize: 20,
      fontWeight: 400,
      borderBottom: `1px solid ${c.border}`,
    },
    box: {
      border: `1px solid ${c.border}`,
      borderRadius: 6,
    },
  };
});

const Section = ({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) => {
  const classes = useStyles();
  return (
    <section id={id} className={classes.section}>
      <h2 className={classes.sectionTitle}>{title}</h2>
      {/* Bloco intermediário: os cartões do Backstage usam height: 100% e,
          direto na seção, cresciam por cima da seção seguinte. */}
      <div>{children}</div>
    </section>
  );
};

export const SettingsPage = () => {
  const classes = useStyles();
  const [active, setActive] = useState(sections[0].id);

  return (
    <Page themeId="home">
      <Header title="Configurações" subtitle="Seu perfil e preferências" />
      <Content>
        <div className={classes.layout}>
          <nav className={classes.nav} aria-label="Seções">
            {sections.map(s => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`${classes.navItem} ${
                  active === s.id ? classes.navActive : ''
                }`}
                onClick={e => {
                  e.preventDefault();
                  setActive(s.id);
                  document
                    .getElementById(s.id)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {s.label}
              </a>
            ))}
          </nav>
          <div className={classes.sections}>
            <Section id="perfil" title="Perfil">
              <UserSettingsProfileCard />
            </Section>
            <Section id="aparencia" title="Aparência">
              <div className={classes.box}>
                <List dense disablePadding>
                  <UserSettingsThemeToggle />
                  <UserSettingsLanguageToggle />
                </List>
              </div>
            </Section>
            <Section id="identidade" title="Identidade">
              <UserSettingsIdentityCard />
            </Section>
          </div>
        </div>
      </Content>
    </Page>
  );
};
