'use client';
import { useStatusMessage } from '../../hooks/useStatusMessage.ts';
import type { MenuItemProps } from './MenuItem';
import { MenuItems, type MenuItemsProps } from './MenuItems';
import { MenuLoadingStatus } from './MenuItemsLoading';
import { VirtualizedMenuItems } from './VirtualizedMenuItems';
import { useMenuSearch } from './useMenuSearch';

export interface MenuProps extends MenuItemsProps {
  searchable?: boolean;
  virtualized?: boolean;
  id?: string;
}

/** Renders nothing with `open={false}`, so a closed panel does not compute its items. */
export const Menu = (props: MenuProps) => (props.open === false ? null : <MenuContent {...props} />);

const MenuContent = ({
  searchable,
  search,
  items = [],
  groups = {},
  variant = 'default',
  size,
  level = 0,
  maxLevels = 3,
  virtualized = false,
  keyboardEvents = false,
  scrollRefStyles = {},
  onActiveItemIdChange,
  a11yMode = 'menu',
  keyboardScope,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  headingLevel,
  open,
  scrollToTopOnOpen,
  autoFocusList,
  loading = false,
  loadingCount,
  loadingTitle,
  loadingLabel = 'Laster …',
  id,
}: MenuProps) => {
  const autoSearch = useMenuSearch({ ...search, items, groups });
  const applicableSearch = searchable
    ? { label: search?.label, hideLabel: search?.hideLabel, ...autoSearch.search }
    : search;
  const announceNoResults = !loading && searchable && autoSearch.hasQuery && autoSearch.resultCount === 0;
  const applicableItems = searchable ? autoSearch.items : items;
  const applicableGroups = searchable ? { ...groups, ...autoSearch.groups } : groups;
  const autoActivateFirstItem = a11yMode !== 'combobox';

  const statusMessage = useStatusMessage(loading ? '' : autoSearch.statusText, autoSearch.query);
  /** In the page from the start, so the first change is announced. */
  const searchStatus = searchable && <MenuLoadingStatus label={statusMessage} />;
  const loadingStatus = loading && <MenuLoadingStatus label={loadingLabel} />;

  if (virtualized) {
    return (
      <>
        <VirtualizedMenuItems
          id={id}
          search={applicableSearch}
          announceNoResults={announceNoResults}
          items={applicableItems as MenuItemProps[]}
          groups={applicableGroups}
          variant={variant}
          size={size}
          level={level}
          maxLevels={maxLevels}
          keyboardEvents={keyboardEvents}
          scrollRefStyles={scrollRefStyles}
          onActiveItemIdChange={onActiveItemIdChange}
          a11yMode={a11yMode}
          keyboardScope={keyboardScope}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          headingLevel={headingLevel}
          open={open}
          scrollToTopOnOpen={scrollToTopOnOpen}
          autoActivateFirstItem={autoActivateFirstItem}
          autoFocusList={autoFocusList}
          loading={loading}
          loadingCount={loadingCount}
          loadingTitle={loadingTitle}
        />
        {searchStatus}
        {loadingStatus}
      </>
    );
  }

  return (
    <>
      <MenuItems
        id={id}
        search={applicableSearch}
        announceNoResults={announceNoResults}
        items={applicableItems as MenuItemProps[]}
        groups={applicableGroups}
        variant={variant}
        size={size}
        level={level}
        maxLevels={maxLevels}
        keyboardEvents={keyboardEvents}
        scrollRefStyles={scrollRefStyles}
        onActiveItemIdChange={onActiveItemIdChange}
        a11yMode={a11yMode}
        keyboardScope={keyboardScope}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        headingLevel={headingLevel}
        open={open}
        scrollToTopOnOpen={scrollToTopOnOpen}
        autoActivateFirstItem={autoActivateFirstItem}
        autoFocusList={autoFocusList}
        loading={loading}
        loadingCount={loadingCount}
        loadingTitle={loadingTitle}
      />
      {searchStatus}
      {loadingStatus}
    </>
  );
};
