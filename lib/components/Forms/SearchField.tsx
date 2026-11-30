import { MagnifyingGlassIcon, XMarkIcon } from '@navikt/aksel-icons';
import cx from 'classnames';
import { useId, useMemo, useState } from 'react';
import { Button, FieldBase, type FieldBaseProps, Input, type InputProps, type MenuItemProps } from '..';
import { TypingIcon } from '../Icon/TypingIcon';
import { Menu, type MenuProps } from '../Menu';
import { useRootContext } from '../RootProvider';
import { getCommonTexts } from '../RootProvider/commonTexts.ts';
import styles from './searchField.module.css';

export interface SearchFieldMenuProps extends MenuProps {
  open?: boolean;
  onClose: () => void;
}

export interface SearchFieldProps extends InputProps {
  className?: string;
  collapsible?: boolean;
  value?: InputProps['value'];
  label?: FieldBaseProps['label'];
  hideLabel?: boolean;
  clearButtonAltText?: string;
  loading?: boolean;
  loadingLabel?: string;
  onClear?: () => void;
  menu?: SearchFieldMenuProps;
}

export const SearchField = ({
  className,
  collapsible,
  loading,
  loadingLabel,
  size,
  color = 'neutral',
  label,
  hideLabel,
  value,
  onClear,
  clearButtonAltText,
  menu,
  minLength,
  ...rest
}: SearchFieldProps) => {
  const texts = getCommonTexts(useRootContext().languageCode);
  const autoId = useId();
  const [menuOpen, setMenuOpen] = useState(false);
  const inputId = rest.id || `search-field-${autoId}`;
  /** Menu adds `-listbox` to its id in combobox mode, so the list id is derived from the menu id. */
  const menuId = `${inputId}-menu`;
  const listId = `${menuId}-listbox`;
  const [activeDescendantId, setActiveDescendantId] = useState<string | undefined>(undefined);
  const clearButtonId = 'searchfield-clear-button-' + useId();
  const showMenu = useMemo(() => {
    if (!menu) return false;
    if (!value || (typeof minLength === 'number' && typeof value === 'string' && value.length < minLength)) {
      return false;
    }
    return menuOpen;
  }, [menu, menuOpen, minLength, value]);

  const menuItemsWithToggle: MenuItemProps[] = useMemo(() => {
    return (menu?.items ?? []).map((item) => ({
      ...item,
      onClick: () => {
        item.onClick?.();
        setMenuOpen(false);
      },
    }));
  }, [menu]);

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter' && showMenu) {
      menu?.items?.[0]?.onClick?.();
      setMenuOpen(false);
      return;
    }

    if (event.key === 'Escape' && showMenu) {
      event.preventDefault();
      event.stopPropagation();
      setMenuOpen(false);
      menu?.onClose();
      const input = document.getElementById(inputId) as HTMLInputElement | null;
      input?.focus();
      return;
    }
    rest.onKeyDown?.(event);

    setMenuOpen(true);
  };

  const handleOnFocus: React.FocusEventHandler<HTMLInputElement> = () => {
    setMenuOpen(true);
  };

  const handleBlurCapture: React.FocusEventHandler = (event) => {
    if (!menuOpen) return;
    const next = event.relatedTarget as Node | null;
    if (next && event.currentTarget.contains(next)) return;
    setMenuOpen(false);
  };

  const handleMenuPointerDown: React.MouseEventHandler<HTMLDivElement> = (event) => {
    // Prevent input blur so menu doesn't unmount before click handlers fire.
    event.preventDefault();
  };

  const handleInputBlur: React.FocusEventHandler<HTMLInputElement> = (event) => {
    const next = event.relatedTarget as HTMLElement | null;
    if (next?.id === clearButtonId) {
      setActiveDescendantId(undefined);
    }
    rest.onBlur?.(event);
  };

  const fieldBaseComponent = (
    <FieldBase
      size={size}
      color={color}
      label={hideLabel ? undefined : label}
      htmlFor={inputId}
      className={cx(styles.field, className)}
      data-collapsible={collapsible ? true : undefined}
      onBlurCapture={handleBlurCapture}
    >
      <span className={styles.hiddenInput} aria-hidden="true">
        {value + ' '}
      </span>
      <Input
        {...rest}
        id={inputId}
        aria-label={hideLabel && typeof label === 'string' ? label : undefined}
        inputSize={5}
        type="search"
        value={value}
        className={`${styles.input} ds-focus`}
        data-collapsible={collapsible ? true : undefined}
        autoCapitalize="off"
        autoComplete="off"
        minLength={minLength}
        onKeyDown={handleKeyDown}
        onBlur={handleInputBlur}
        {...(menu && {
          role: 'combobox',
          'aria-autocomplete': 'list',
          'aria-expanded': Boolean(showMenu),
          'aria-haspopup': 'listbox',
          'aria-controls': showMenu ? listId : undefined,
          'aria-activedescendant': showMenu ? activeDescendantId : undefined,
          onFocus: handleOnFocus,
        })}
      />
      {loading ? (
        <TypingIcon aria-hidden className={styles.icon} />
      ) : (
        <MagnifyingGlassIcon aria-hidden className={styles.icon} />
      )}
      {onClear && !!value && (
        <span className={styles.clear}>
          <Button
            id={clearButtonId}
            data-testid="clear-button"
            size="xs"
            rounded
            icon
            variant="tinted"
            className={styles.clearButton}
            onClick={() => {
              onClear?.();
              document.getElementById(inputId)?.focus();
            }}
            aria-label={clearButtonAltText ?? texts.clearSearch}
            data-action="clear-input"
          >
            <XMarkIcon aria-hidden />
          </Button>
        </span>
      )}
    </FieldBase>
  );

  // 1. Render standard field without menu
  if (!menu) {
    return fieldBaseComponent;
  }

  return (
    <div className={styles.fieldContainer}>
      {fieldBaseComponent}
      {showMenu && (
        <div className={styles.autocomplete} aria-hidden={!showMenu} onMouseDown={handleMenuPointerDown}>
          <Menu
            {...menu}
            id={menuId}
            aria-label={menu?.['aria-label'] ?? (menu?.['aria-labelledby'] ? undefined : texts.suggestions)}
            items={menuItemsWithToggle}
            groups={menu?.groups}
            keyboardEvents
            a11yMode="combobox"
            open={showMenu}
            autoFocusList={false}
            onActiveItemIdChange={setActiveDescendantId}
          />
        </div>
      )}
    </div>
  );
};
