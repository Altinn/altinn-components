'use client';
import { useEffect, useMemo, useState } from 'react';
import type { MenuGroupProps, MenuItemProps, MenuProps } from '../Menu/';

export type FilterState = Record<string, (string | number)[] | undefined>;

export interface FilterGroupProps extends MenuGroupProps {
  name?: string;
}

export type FilterGroups = Record<string, FilterGroupProps>;

export interface FilterProps extends Omit<MenuProps, 'variant'> {
  id?: string;
  groupId?: string;
  name: string;
  icon?: MenuItemProps['icon'];
  label?: string;
  title?: MenuItemProps['title'];
  /** Advisory text set as the native HTML `title` attribute (tooltip) on the filter button. */
  htmlTitle?: string;
  description?: MenuItemProps['description'];
  removable?: boolean;
  groups?: FilterGroups;
  items: MenuItemProps[];
  /** Called when the filter menu opens or closes, e.g. to fetch items lazily on first open */
  onOpenChange?: (open: boolean) => void;
}

interface UseFilterProps {
  filters: FilterProps[];
  filterState?: FilterState;
  onFilterStateChange?: (state: FilterState) => void;
  /** Name of the open filter. It stays while it is open, also without values, so focus is not lost. */
  openName?: string;
}

const getFilterId = (name: string, id?: string) => id || `toolbar-filter-${name}`;

export const useFilter = ({ filters = [], filterState, onFilterStateChange, openName }: UseFilterProps) => {
  const applicableFilterState = filterState || {};
  const changeFilterState = typeof onFilterStateChange === 'function' ? onFilterStateChange : () => {};

  const [visibleFilterNames, setVisibleFilterNames] = useState<string[]>(() =>
    filters
      .filter((item) => !item.removable || typeof applicableFilterState[item.name] !== 'undefined')
      .map((item) => item.name),
  );

  const visibleFilters = useMemo(
    () =>
      visibleFilterNames
        .map((name) => filters.find((item) => item.name === name))
        .filter((item): item is FilterProps => typeof item !== 'undefined'),
    [filters, visibleFilterNames],
  );

  const hiddenFilters = useMemo(
    () => filters.filter((item) => !visibleFilterNames.includes(item.name)),
    [filters, visibleFilterNames],
  );

  useEffect(() => {
    const externallyVisible = filters
      .filter((item) => !item.removable || typeof applicableFilterState[item.name] !== 'undefined')
      .map((item) => item.name);

    setVisibleFilterNames((prev) => {
      const next = [
        ...prev.filter((name) => externallyVisible.includes(name) || name === openName),
        ...externallyVisible.filter((name) => !prev.includes(name)),
      ];
      if (next.length === prev.length && next.every((name, i) => name === prev[i])) {
        return prev;
      }
      return next;
    });
  }, [filters, applicableFilterState, openName]);

  /** Values of radio options sharing a name, which checkboxes under that name replace. */
  const radioValuesFor = (name: string) =>
    new Set(
      filters
        .flatMap((filter) => filter.items ?? [])
        .filter((option) => option.name === name && option.role === 'radio' && option.value !== undefined)
        .map((option) => String(option.value)),
    );

  const onFilterChange = (type: string, name: string, value: string) => {
    const values = [value];

    if (type === 'radio') {
      changeFilterState({
        ...applicableFilterState,
        [name]: values,
      });
      return;
    }

    /** A radio and a checkbox under one name are alternatives, never both at once. */
    const radioValues = radioValuesFor(name);
    const current = (applicableFilterState[name] ?? []).filter((v) => !radioValues.has(String(v)));

    changeFilterState({
      ...applicableFilterState,
      [name]: current.some((v) => values.includes(String(v)))
        ? current.filter((v) => !values.includes(String(v)))
        : [...current, ...values],
    });
  };

  /** Every state key a filter writes: its own name, its options' names, and the dates of a date picker. */
  const stateKeysFor = (name: string) => {
    const keys = new Set([name]);
    for (const option of filters.find((filter) => filter.name === name)?.items ?? []) {
      if (option.role === 'datepicker') {
        keys.add('fromDate');
        keys.add('toDate');
      } else if (option.name) {
        keys.add(option.name);
      }
    }
    return keys;
  };

  const onFilterRemove = (name: string) => {
    setVisibleFilterNames((prev) => prev.filter((n) => n !== name));
    const cleared = Object.fromEntries([...stateKeysFor(name)].map((key) => [key, undefined]));
    changeFilterState({
      ...applicableFilterState,
      ...cleared,
    });
  };

  const onFilterAdd = (name: string) => {
    if (!visibleFilterNames.includes(name)) {
      setVisibleFilterNames((prev) => [...prev, name]);
    }
    changeFilterState({
      ...applicableFilterState,
      [name]: applicableFilterState[name] ?? [],
    });
    requestAnimationFrame(() => {
      const el: HTMLButtonElement | null = document.querySelector(`[data-id="filter-button-${name}"]`);
      el?.click();
    });
  };

  return {
    visibleFilters: visibleFilters?.map((item) => ({
      ...item,
      items: item.items?.map((option) => ({
        ...option,
        checked: Boolean(
          option?.name && option?.value !== undefined && applicableFilterState?.[option.name]?.includes(option.value),
        ),
      })),
      id: getFilterId(item.name, item.id),
    })),
    hiddenFilters: hiddenFilters?.map((item) => ({
      ...item,
      as: undefined /** Avoid using custom filter component as a menuItem */,
      id: getFilterId(item.name, item.id),
    })),
    onFilterChange,
    onFilterRemove,
    onFilterAdd,
  };
};
