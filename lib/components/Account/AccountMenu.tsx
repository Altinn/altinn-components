'use client';
import { type CSSProperties, useEffect, useMemo, useState } from 'react';
import { Menu, type MenuItemProps, type MenuListSearchProps, type MenuProps, useRootContext } from '../';
import { useStatusMessage } from '../../hooks/useStatusMessage.ts';
import { createSearchMatcher, prepareSearchWords } from '../Menu/searchMatcher.ts';
import { getCommonTexts } from '../RootProvider/commonTexts.ts';

export interface AccountSearchProps extends MenuListSearchProps {
  hidden?: boolean;
  getResultsLabel?: (hits: number) => string;
}

export interface AccountMenuItemProps extends MenuItemProps {
  id: string;
  type: 'person' | 'company' | 'group' | 'subunit';
  name: string;
}

export interface AccountMenuProps extends MenuProps {
  items: AccountMenuItemProps[];
  search?: AccountSearchProps;
  currentAccount?: AccountMenuItemProps;
  onSelectAccount?: (id: string) => void;
  filterAccount?: (item: AccountMenuItemProps, q: string) => boolean;
  scrollRefStyles?: CSSProperties;
  keyboardEvents?: boolean;
}

export const AccountMenu = ({
  items = [],
  groups = {},
  search,
  filterAccount,
  onSelectAccount,
  currentAccount,
  virtualized,
  keyboardEvents,
  scrollRefStyles,
  a11yMode = 'list',
  headingLevel,
}: AccountMenuProps) => {
  const accountMenu: AccountMenuItemProps[] = items.map((item) => ({
    ...item,
    title: item?.title || item.name,
    groupId: item.groupId || 'search',
    selected: item.selected ?? currentAccount?.id === item.id,
    // In other modes the controls are inside the item, which then cannot be a <button>.
    as: a11yMode !== 'list' && item.controls ? 'div' : item.as,
    onClick: () => {
      !item.disabled && onSelectAccount?.(item.id);
    },
  }));

  const [filterString, setFilterString] = useState<string>('');

  // Sync filterString with external search value
  useEffect(() => {
    if (search?.value !== undefined) {
      setFilterString(search.value);
    }
  }, [search?.value]);

  const isFiltering = filterString !== '';
  const preparedWords = useMemo(
    () =>
      isFiltering
        ? items.map((item) =>
            prepareSearchWords([item.name, item.description?.toString(), ...(item.searchWords ?? [])]),
          )
        : [],
    [isFiltering, items],
  );

  const filteredAccountMenu = useMemo(() => {
    if (!filterString) return accountMenu;

    const matchesQuery = createSearchMatcher(filterString);
    const isMatch = (item: AccountMenuItemProps, index: number) =>
      filterAccount ? filterAccount(item, filterString) : matchesQuery(preparedWords[index]);

    return Array.from(
      new Map(
        accountMenu.filter(isMatch).map((item) => [
          item.id,
          {
            ...item,
            groupId: 'search',
            title: item?.title || item.name,
            highlightWords: [filterString],
          },
        ]),
      ).values(),
    );
  }, [accountMenu, filterString, filterAccount, preparedWords]);

  const texts = getCommonTexts(useRootContext().languageCode);
  const resultsLabel = filterString
    ? (search?.getResultsLabel?.(filteredAccountMenu.length) ?? texts.hits(filteredAccountMenu.length))
    : '';

  const statusMessage = useStatusMessage(resultsLabel, filterString.trim());

  const filterAccountGroups = filterString
    ? {
        search: {
          title: resultsLabel,
          titleAs: 'text' as const,
        },
      }
    : groups;

  const defaultAccountSearch: MenuListSearchProps = {
    name: 'account-search',
    value: filterString,
    placeholder: search?.placeholder ?? texts.findAccount,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => setFilterString(event.target.value),
    onClear: () => setFilterString(''),
  };

  const accountSwitcher: MenuItemProps[] = [
    ...(filteredAccountMenu.length > 0 ? filteredAccountMenu : [{ id: 'search', groupId: 'search', hidden: true }]),
  ];

  return (
    <>
      <output
        className="ds-sr-only"
        // biome-ignore lint/a11y/noRedundantRoles: VoiceOver does not announce <output> reliably without the role
        // biome-ignore lint/a11y/useSemanticElements: same reason
        role="status"
        aria-live="polite"
      >
        {statusMessage}
      </output>
      <Menu
        variant="default"
        size="md"
        search={search && !search.hidden ? defaultAccountSearch : undefined}
        groups={filterAccountGroups}
        items={accountSwitcher}
        virtualized={virtualized}
        keyboardEvents={keyboardEvents}
        scrollRefStyles={scrollRefStyles}
        a11yMode={a11yMode}
        headingLevel={headingLevel}
      />
    </>
  );
};
