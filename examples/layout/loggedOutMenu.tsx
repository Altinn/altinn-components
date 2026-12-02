import {
  Buildings2Icon,
  ChatExclamationmarkIcon,
  InboxFillIcon,
  MagnifyingGlassIcon,
  MenuGridIcon,
  PadlockLockedFillIcon,
} from '@navikt/aksel-icons';
import type { MenuProps } from '../../lib';

/**
 * Global menu before login. Logging in is done from the header, not from the menu.
 * Items that go somewhere are links: pass `href`, or `as` for a router link.
 */
export const loggedOutMenu: MenuProps = {
  groups: {
    apps: {},
    help: { divider: false },
  },
  items: [
    { id: 'inbox', groupId: 'apps', size: 'lg', icon: InboxFillIcon, title: 'Innboks', href: '#inbox' },
    {
      id: 'admin',
      groupId: 'apps',
      size: 'lg',
      icon: PadlockLockedFillIcon,
      title: 'Tilgangsstyring',
      href: '#access',
    },
    { id: 'forms', groupId: 'apps', size: 'lg', icon: MenuGridIcon, title: 'Alle skjema og tjenester', href: '#forms' },
    {
      id: 'search',
      groupId: 'apps',
      size: 'lg',
      icon: MagnifyingGlassIcon,
      title: 'Søk på altinn.no',
      href: '#search',
    },
    {
      id: 'startup',
      groupId: 'help',
      size: 'sm',
      icon: Buildings2Icon,
      title: 'Starte og drive bedrift',
      href: '#start-business',
    },
    {
      id: 'help',
      groupId: 'help',
      size: 'sm',
      icon: ChatExclamationmarkIcon,
      title: 'Trenger du hjelp?',
      href: '#help',
    },
  ],
};
