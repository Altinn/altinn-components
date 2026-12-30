import { XMarkIcon } from '@navikt/aksel-icons';
import { type ReactNode, useEffect, useId, useMemo, useState } from 'react';
import { Button } from '../Button';
import { useRootContext } from '../RootProvider';
import { getCommonTexts } from '../RootProvider/commonTexts.ts';
import { ToolbarControls } from './ToolbarControls.tsx';
import { ToolbarFilterAddMenu } from './ToolbarFilterAddMenu.tsx';
import { ToolbarFilterMenu } from './ToolbarFilterMenu.tsx';
import { type FilterProps, type FilterState, useFilter } from './useFilter';

export interface ToolbarFilterProps {
  disabled?: boolean;
  filters: FilterProps[];
  addLabel?: string;
  addNextLabel?: string;
  resetLabel?: string;
  removeLabel?: string;
  submitLabel?: string;
  getFilterLabel?: (name: string, filterValues: (string | number)[] | undefined) => string | undefined;
  filterState?: FilterState;
  onFilterStateChange?: (state: FilterState) => void;
  virtualized?: boolean;
  controls?: ReactNode;
  showResetButton?: boolean;
}

export const ToolbarFilter = ({
  disabled,
  filters,
  filterState = {},
  onFilterStateChange,
  addLabel = 'Legg til filter',
  addNextLabel = 'Legg til',
  resetLabel = 'Nullstill',
  removeLabel = 'Fjern filter',
  submitLabel,
  getFilterLabel,
  virtualized,
  showResetButton = true,
  controls,
}: ToolbarFilterProps) => {
  const [openId, setOpenId] = useState<string | undefined>(undefined);
  const { visibleFilters, hiddenFilters, onFilterAdd, onFilterChange, onFilterRemove } = useFilter({
    filters,
    filterState,
    onFilterStateChange,
    openName: openId,
  });

  /** Show reset button if filters are removable and filterState is not empty */
  const removableFilterNames = useMemo(
    () => filters?.filter((filter) => filter.removable)?.map((filter) => filter.name) ?? [],
    [filters],
  );
  const resetButton =
    showResetButton &&
    removableFilterNames.length > 0 &&
    Object.values(filterState)?.some((values) => values && values?.length > 0);

  /**
   * Focus moves to the next filter, else the one before, else the add button, and its name says what was removed
   * until it leaves. Not a live region, since VoiceOver skips those during focus changes.
   */
  const texts = getCommonTexts(useRootContext().languageCode);
  const removalId = useId();
  const [removal, setRemoval] = useState<{ message: string; targets: string[] } | null>(null);

  useEffect(() => {
    if (!removal) return;
    const target =
      removal.targets
        .map((name) => document.querySelector<HTMLElement>(`[data-id="filter-button-${name}"]`))
        .find(Boolean) ?? document.getElementById('tool-filter-add-trigger');
    if (!target?.id) return;
    const ownLabel = target.getAttribute('aria-labelledby');
    const restore = () => {
      if (ownLabel) target.setAttribute('aria-labelledby', ownLabel);
      else target.removeAttribute('aria-labelledby');
    };
    const focusTarget = () => {
      target.setAttribute('aria-labelledby', `${removalId} ${ownLabel ?? target.id}`);
      target.addEventListener('blur', restore, { once: true });
      target.focus();
    };
    focusTarget();
    // After a click outside the filter, Firefox moves focus on to the page.
    const raf = requestAnimationFrame(() => {
      if (document.activeElement === document.body) focusTarget();
    });
    return () => cancelAnimationFrame(raf);
  }, [removal, removalId]);

  const removeFilter = (name: string, label?: string) => {
    const index = visibleFilters.findIndex((filter) => filter.name === name);
    const others = visibleFilters.filter((filter) => filter.name !== name).map((filter) => filter.name);
    onFilterRemove(name);
    setRemoval({
      message: texts.filterRemoved(label || name),
      targets: [...others.slice(index), ...others.slice(0, index).reverse()],
    });
  };

  const notifyOpenChange = (id: string | undefined, open: boolean) => {
    filters.find((filter) => filter.name === id)?.onOpenChange?.(open);
  };

  const onToggle = (id: string) => {
    const opening = openId !== id;
    notifyOpenChange(openId, false);
    if (opening) {
      notifyOpenChange(id, true);
    }
    setOpenId(opening ? id : undefined);
  };

  const onClose = () => {
    notifyOpenChange(openId, false);
    setOpenId(undefined);
  };

  const handleReset = () => {
    for (const name of removableFilterNames) {
      onFilterRemove(name);
    }
    onFilterStateChange?.({});
    setRemoval({
      message: texts.filtersRemoved,
      targets: visibleFilters.filter((filter) => !filter.removable).map((filter) => filter.name),
    });
  };

  return (
    <>
      {visibleFilters?.map((filter, index) => {
        const label = getFilterLabel?.(filter?.name, filterState?.[filter?.id]) ?? filter?.label;
        return (
          <ToolbarFilterMenu
            key={index}
            {...filter}
            disabled={disabled}
            submitLabel={submitLabel}
            onToggle={() => onToggle(filter.name)}
            onClose={onClose}
            open={openId === filter.name}
            label={label}
            onRemove={() => removeFilter(filter.name, label)}
            removeLabel={removeLabel}
            onFilterChange={onFilterChange}
            onFilterStateChange={onFilterStateChange}
            filterState={filterState}
          />
        );
      })}
      {!disabled && hiddenFilters?.length > 0 && (
        <ToolbarFilterAddMenu
          name="add"
          onToggle={() => onToggle('add')}
          onClose={onClose}
          open={openId === 'add'}
          items={hiddenFilters}
          onAdd={onFilterAdd}
          label={visibleFilters?.length > 0 ? addNextLabel : addLabel}
          virtualized={virtualized}
          title={addLabel}
        />
      )}
      {(resetButton || controls) && (
        <ToolbarControls>
          {!disabled && resetButton && (
            <Button onClick={handleReset} variant="ghost">
              <XMarkIcon aria-hidden="true" />
              <span>{resetLabel}</span>
            </Button>
          )}
          {controls}
        </ToolbarControls>
      )}
      <span id={removalId} hidden>
        {removal?.message ? `${removal.message}.` : ''}
      </span>
    </>
  );
};
