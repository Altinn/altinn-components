import {
  ArchiveIcon,
  BellIcon,
  BookmarkIcon,
  Buildings2Icon,
  ChatExclamationmarkIcon,
  DocPencilIcon,
  FileCheckmarkIcon,
  InboxFillIcon,
  MagnifyingGlassIcon,
  MenuGridIcon,
  PadlockLockedFillIcon,
  PersonCircleIcon,
  PersonGroupIcon,
  TrashIcon,
} from '@navikt/aksel-icons';
import { accountMenu } from '../';
import type { AccountMenuProps, MenuItemProps, MenuProps } from '../../lib';

/** Items that go somewhere are links: pass `href`, or `as` for a router link. */
export const desktopMenuItems: MenuProps['items'] = [
  {
    id: 'inbox',
    groupId: 'apps',
    size: 'lg',
    icon: InboxFillIcon,
    title: 'Innboks',
    href: '#inbox',
    selected: true,
  },
  {
    id: 'admin',
    groupId: 'apps',
    size: 'lg',
    icon: PadlockLockedFillIcon,
    title: 'Tilgangsstyring',
    href: '#access',
  },
  {
    id: 'forms',
    groupId: 'apps',
    size: 'lg',
    icon: MenuGridIcon,
    title: 'Alle skjema',
    href: '#forms',
  },
  {
    id: 'search',
    groupId: 'apps',
    size: 'lg',
    icon: MagnifyingGlassIcon,
    title: 'Søk på altinn.no',
    href: '#search',
  },
  {
    id: 'profile',
    groupId: 'profile',
    size: 'sm',
    icon: PersonCircleIcon,
    title: 'Din profil',
    href: '#profile',
  },
  {
    id: 'actors',
    groupId: 'profile',
    size: 'sm',
    icon: PersonGroupIcon,
    title: 'Aktører og favoritter',
    href: '#actors',
  },
  {
    id: 'notifications',
    groupId: 'profile',
    size: 'sm',
    icon: BellIcon,
    title: 'Varslingsadresser',
    href: '#notifications',
  },
  {
    id: 'bookmarks',
    groupId: 'profile',
    size: 'sm',
    icon: BookmarkIcon,
    title: 'Lagrede søk',
    href: '#saved-searches',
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
];

export const desktopMenu: MenuProps = {
  groups: {
    apps: {},
    // Inbox folders (mobile) share the inbox card without dividers
    inbox: {
      divider: false,
    },
    profile: {
      title: 'Logget inn som Mathias Dyngeland',
      divider: false,
    },
    help: {
      divider: true,
    },
  },
  items: desktopMenuItems,
};

const mobileMenuItems = desktopMenu.items?.map((item): MenuItemProps => {
  if (item.id === 'inbox') {
    return {
      ...item,
      expanded: true,
      items: [
        {
          id: 'drafts',
          groupId: 'inbox',
          size: 'md',
          icon: DocPencilIcon,
          title: 'Utkast',
          href: '#drafts',
          badge: {
            label: '2',
          },
        },
        {
          id: 'sent',
          groupId: 'inbox',
          size: 'md',
          icon: FileCheckmarkIcon,
          title: 'Sendt',
          href: '#sent',
          badge: {
            label: '3',
          },
        },
        {
          id: 'archive',
          groupId: 'inbox',
          size: 'md',
          icon: ArchiveIcon,
          title: 'Arkivert',
          href: '#archive',
        },
        {
          id: 'trash',
          groupId: 'inbox',
          size: 'md',
          icon: TrashIcon,
          title: 'Papirkurv',
          href: '#bin',
        },
      ],
    };
  }
  return item;
});

export const mobileMenu = {
  ...desktopMenu,
  items: mobileMenuItems,
};

export const globalMenu = {
  accountMenu: {
    ...accountMenu,
    virtualized: true,
  } as unknown as AccountMenuProps,
  menu: desktopMenu,
  currentEndUserLabel: 'Logget inn som Mathias Dyngeland',
  menuLabel: 'Meny',
  backLabel: 'Tilbake',
  logoutButton: { label: 'Logg ut' },
  changeLabel: 'Endre',
};
