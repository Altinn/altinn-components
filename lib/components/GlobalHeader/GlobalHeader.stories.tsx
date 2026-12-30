import type { Meta } from '@storybook/react-vite';
import { type ReactElement, useState } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { expect, spyOn, userEvent, waitFor, within } from 'storybook/test';
import {
  getAuthorizedPartiesData,
  getSyntheticAuthorizedPartiesData,
  header,
  useGlobalHeader,
  useGlobalMenu,
} from '../../../examples';
import { useAccountSelector } from '../../hooks';
import { mockPolyfilledPopover } from '../../test-utils/mockPolyfilledPopover';
import type { AccountSelectorProps } from '../AccountSelector';
import { RootProvider } from '../RootProvider';
import { GlobalHeader, type GlobalHeaderProps } from './';

const meta = {
  title: 'Layout/GlobalHeader',
  component: GlobalHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    ...header,
  },
} satisfies Meta<typeof GlobalHeader>;

export default meta;

export const Login = () => {
  const header = useGlobalHeader({ state: 'loggedOut' });
  return (
    <RootProvider>
      <GlobalHeader {...(header as GlobalHeaderProps)} />
    </RootProvider>
  );
};

export const LoggedIn = () => {
  const globalMenu = useGlobalMenu({ accountId: 'diaspora' });

  // Use the useAccountSelector hook to get account menu and loading state
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(
    '167536b5-f8ed-4c5a-8f48-0279507e53ae',
  );
  const authorizedParties = getAuthorizedPartiesData(); // Fetch your authorized parties data from external source
  const selfAccountUuid = '167536b5-f8ed-4c5a-8f48-0279507e53ae';
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids((prev) => (prev.includes(uuid) ? prev.filter((id) => id !== uuid) : [...prev, uuid]));
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
  });
  return (
    <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>
  );
};

export const MenuIsNavigation = {
  parameters: { screenshot: { skip: true } },
  render: () => {
    const header = useGlobalHeader({ state: 'loggedIn' });
    return (
      <RootProvider>
        <GlobalHeader {...(header as GlobalHeaderProps)} />
      </RootProvider>
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const doc = canvasElement.ownerDocument;
    const menuButton = doc.querySelector('#header-menu-root > button') as HTMLElement;
    const panel = doc.getElementById('header-menu-panel') as HTMLElement;

    expect(menuButton).not.toHaveAttribute('aria-haspopup');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(menuButton);
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'true'));
    expect(menuButton).toHaveAttribute('aria-controls', panel.id);

    expect(panel).not.toHaveAttribute('role');
    expect(panel).not.toHaveAttribute('aria-modal');
    const nav = within(panel).getByRole('navigation');
    expect(within(nav).getAllByRole('list').length).toBeGreaterThan(0);
    expect(within(nav).getAllByRole('listitem').length).toBeGreaterThan(0);
    expect(
      panel.querySelectorAll(
        '[role="menu"], [role="menuitem"], [role="menuitemradio"], [role="radiogroup"], [aria-haspopup]',
      ),
    ).toHaveLength(0);

    expect(within(nav).getByRole('link', { name: 'Innboks' })).toHaveAttribute('href');
    expect(within(nav).getByRole('link', { name: 'Din profil' })).toBeInTheDocument();
    expect(within(nav).queryByRole('link', { name: 'Språk/language' })).toBeNull();
    expect(within(nav).getByRole('button', { name: 'Språk/language' })).toBeInTheDocument();

    expect(menuButton).toHaveFocus();
    await userEvent.tab();
    expect(nav.contains(doc.activeElement)).toBe(true);

    await userEvent.click(within(nav).getByRole('button', { name: 'Språk/language' }));
    const current = await within(panel).findByRole('button', { name: 'Bokmål' });
    await waitFor(() => expect(panel.querySelector('[data-id]')).toHaveFocus());
    expect(within(panel).getByRole('heading', { name: 'Språk/language' })).toBeInTheDocument();
    expect(current).toHaveAttribute('aria-current', 'true');
    expect(within(panel).getByRole('button', { name: 'English' })).not.toHaveAttribute('aria-current');
    expect(within(panel).queryAllByRole('link')).toHaveLength(0);

    await userEvent.click(panel.querySelector('[data-id]') as HTMLElement);
    await waitFor(() => expect(within(panel).getByRole('button', { name: 'Språk/language' })).toHaveFocus());

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(menuButton).toHaveFocus());

    const accountButton = within(canvasElement).getByRole('button', { name: /^Bytt aktør: \S/ });
    expect(accountButton).toHaveAttribute('aria-haspopup', 'dialog');
    expect(accountButton).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(accountButton);
    await waitFor(() => expect(accountButton).toHaveAttribute('aria-controls', 'header-account'));
    expect(doc.getElementById('header-account')?.tagName).toBe('DIALOG');
  },
};

const LoggedInHeader = () => {
  const header = useGlobalHeader({ state: 'loggedIn' });
  return (
    <RootProvider>
      <GlobalHeader {...(header as GlobalHeaderProps)} />
    </RootProvider>
  );
};

/** Browser globals a server does not have. `window` itself cannot be removed. */
const browserOnlyGlobals = ['HTMLElement', 'CSS'] as const;

/** Render to HTML as a server would, without the browser's DOM classes. */
const renderOnServer = (element: ReactElement) => {
  const saved = browserOnlyGlobals.map((name) => [name, Object.getOwnPropertyDescriptor(window, name)] as const);
  for (const name of browserOnlyGlobals) Reflect.deleteProperty(window, name);
  try {
    // Not `expect`: Storybook's instrumented expect uses `instanceof HTMLElement`.
    if (typeof HTMLElement !== 'undefined') throw new Error('HTMLElement is still defined');
    return renderToString(element);
  } finally {
    for (const [name, descriptor] of saved) {
      if (descriptor) Object.defineProperty(window, name, descriptor);
    }
  }
};

/** Runs as a test, but hidden from the sidebar and the docs page. */
const testOnly = ['!dev', '!autodocs'];

/** HTML from the server, then hydrated in the browser, as in Next.js. Opening the menu must work. */
export const ServerRendered = {
  tags: testOnly,
  parameters: { screenshot: { skip: true } },
  render: () => <div data-testid="server-rendered" />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const container = within(canvasElement).getByTestId('server-rendered');
    container.innerHTML = renderOnServer(<LoggedInHeader />);

    const errors: unknown[] = [];
    const consoleError = spyOn(console, 'error');
    const root = hydrateRoot(container, <LoggedInHeader />, {
      onRecoverableError: (error) => errors.push(error),
      onUncaughtError: (error) => errors.push(error),
    });

    try {
      const menuButton = () => container.querySelector('#header-menu-root > button') as HTMLElement;
      const panel = () => container.querySelector('#header-menu-panel') as HTMLElement;

      // The server can't tell if the browser has popovers, so the panel becomes one after hydration.
      await waitFor(() => expect(panel()).toHaveAttribute('popover', 'manual'));
      const mismatches = consoleError.mock.calls.filter(([message]) => String(message).includes('hydrat'));
      expect(mismatches).toEqual([]);

      await userEvent.click(menuButton());
      await waitFor(() => expect(menuButton()).toHaveAttribute('aria-expanded', 'true'));
      expect(panel().matches(':popover-open')).toBe(true);
      expect(errors).toEqual([]);
    } finally {
      consoleError.mockRestore();
      root.unmount();
    }
  },
};

/** Without anchor positioning the panel is placed from the trigger, which must not move the full-screen menu. */
export const MenuFillsSmallScreenWithoutAnchorPositioning = {
  tags: testOnly,
  globals: {
    viewport: { value: 'mobile1' },
  },
  // storycap captures after the viewport has been reset, so a baseline here would show the desktop rendering.
  parameters: { screenshot: { skip: true } },
  beforeEach: () => {
    const supports = CSS.supports.bind(CSS);
    const spy = spyOn(CSS, 'supports').mockImplementation((property: string, value?: string) =>
      property.startsWith('anchor') ? false : value === undefined ? supports(property) : supports(property, value),
    );
    return () => spy.mockRestore();
  },
  render: () => <LoggedInHeader />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const doc = canvasElement.ownerDocument;
    expect(window.innerWidth).toBeLessThan(1024);
    expect(CSS.supports('anchor-name', '--a')).toBe(false);

    const menuButton = doc.querySelector('#header-menu-root > button') as HTMLElement;
    const panel = doc.getElementById('header-menu-panel') as HTMLElement;
    await userEvent.click(menuButton);
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'true'));

    await waitFor(() => {
      const { left, right } = panel.getBoundingClientRect();
      expect(Math.round(left)).toBe(0);
      expect(Math.round(right)).toBe(doc.documentElement.clientWidth);
    });
  },
};

/** A polyfilled popover has no top layer, so the panel must be placed next to the button instead of on the page. */
export const MenuIsReachableWithPolyfilledPopover = {
  tags: testOnly,
  parameters: { screenshot: { skip: true } },
  beforeEach: mockPolyfilledPopover,
  render: () => <LoggedInHeader />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const doc = canvasElement.ownerDocument;
    expect(window.innerWidth).toBeGreaterThanOrEqual(1024);
    expect(HTMLElement.prototype.showPopover).toBeInstanceOf(Function);

    const menuButton = doc.querySelector('#header-menu-root > button') as HTMLElement;
    const panel = doc.getElementById('header-menu-panel') as HTMLElement;
    await userEvent.click(menuButton);
    await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'true'));
    expect(panel).not.toHaveAttribute('popover');

    const logout = within(panel).getByRole('button', { name: 'Logg ut' });
    await waitFor(() => {
      const button = menuButton.getBoundingClientRect();
      const { top, left, right } = panel.getBoundingClientRect();
      expect(top).toBeGreaterThanOrEqual(button.bottom);
      expect(top).toBeLessThan(button.bottom + 32);
      expect(left).toBeGreaterThanOrEqual(0);
      expect(right).toBeLessThanOrEqual(doc.documentElement.clientWidth);

      const { x, y, width, height } = logout.getBoundingClientRect();
      expect(logout.contains(doc.elementFromPoint(x + width / 2, y + height / 2))).toBe(true);
    });
  },
};

export const CompanyAccount = () => {
  const header = useGlobalHeader({ currentAccountIndex: 5 });
  return (
    <RootProvider>
      <GlobalHeader {...(header as GlobalHeaderProps)} />
    </RootProvider>
  );
};

export const DisabledAccountSelection = () => {
  const header = useGlobalHeader({ currentAccountIndex: 5 });
  return <GlobalHeader {...(header as GlobalHeaderProps)} disableAccountSelection />;
};

export const WithCustomBadge = () => {
  const header = useGlobalHeader({});
  return (
    <RootProvider>
      <GlobalHeader {...(header as GlobalHeaderProps)} badge={{ label: 'Beta', color: 'person' }} />
    </RootProvider>
  );
};

export const Loading = () => {
  const header = useGlobalHeader({ state: 'loading' });
  return (
    <RootProvider>
      <GlobalHeader {...(header as GlobalHeaderProps)} />
    </RootProvider>
  );
};

export const LoadingDisabledAccountSelection = () => {
  const { globalMenu, accountSelector, onLoginClick, locale } = useGlobalHeader({ state: 'loading' });
  return (
    <RootProvider>
      <GlobalHeader
        globalMenu={globalMenu}
        accountSelector={accountSelector as AccountSelectorProps}
        onLoginClick={onLoginClick}
        locale={locale}
        disableAccountSelection
      />
    </RootProvider>
  );
};

export const WithVirtualizationEnabled = () => {
  const globalMenu = useGlobalMenu({ accountId: 'diaspora' });

  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const authorizedParties = getSyntheticAuthorizedPartiesData(1000);
  const selfAccountUuid = authorizedParties.find((p) => p.type === 'Person' || p.type === 'SelfIdentified')?.partyUuid;
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(selfAccountUuid);
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids((prev) => (prev.includes(uuid) ? prev.filter((id) => id !== uuid) : [...prev, uuid]));
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    virtualized: true,
  });
  return (
    <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>
  );
};

export const WithShortAccountList = () => {
  const globalMenu = useGlobalMenu({ accountId: 'diaspora' });

  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const authorizedParties = getSyntheticAuthorizedPartiesData(2);
  const selfAccountUuid = authorizedParties.find((p) => p.type === 'Person' || p.type === 'SelfIdentified')?.partyUuid;
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(selfAccountUuid);
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids((prev) => (prev.includes(uuid) ? prev.filter((id) => id !== uuid) : [...prev, uuid]));
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    virtualized: true,
  });
  return (
    <RootProvider>
      <GlobalHeader globalMenu={globalMenu} accountSelector={accountSelector} />
    </RootProvider>
  );
};
