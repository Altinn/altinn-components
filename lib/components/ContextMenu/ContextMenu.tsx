import { MenuElipsisHorizontalIcon } from '@navikt/aksel-icons';
import { useEffect, useId, useMemo, useRef } from 'react';
import { useIsDesktop } from '../../hooks/useIsDesktop.ts';
import { Button } from '../Button';
import { Dropdown, type DropdownProps } from '../Dropdown';
import { DsDialog } from '../DsComponents';
import { Menu, type MenuItemColor, type MenuProps } from '../Menu';
import { useDropdownMenuController } from '../Menu/useDropdownMenuController.tsx';
import { useRootContext } from '../RootProvider';
import { Tooltip } from '../Tooltip';
import { Heading } from '../Typography';
import styles from './contextMenu.module.css';

export interface ContextMenuProps extends MenuProps {
  id?: string;
  /** Tooltip on the button. Default «Åpne meny». */
  title?: string;
  /** What the menu belongs to, added to the button name: «Åpne meny: Skattemelding 2024». */
  label?: string;
  /** Heading of the bottom sheet below desktop width. Default `label`, else «Meny». */
  heading?: string;
  placement?: DropdownProps['placement'];
  /**
   * Replaces the whole name of the button, so «Åpne meny», the text in the tooltip, is not part of it.
   * @deprecated Use `label`, which keeps «Åpne meny» in the name: «Åpne meny: <label>».
   */
  'aria-label'?: string;
  color?: MenuItemColor;
}

/**
 * A dropdown next to the button on desktop.
 * Below desktop width, a bottom sheet (Designsystemet's Dialog with `placement="bottom"`) with a heading and a close button.
 * In the sheet the actions are a plain list of buttons, reached with Tab, without arrow keys.
 */
export const ContextMenu = ({
  groups = {},
  items,
  title,
  label,
  heading,
  color,
  id = 'context-menu',
  placement = 'right',
  'aria-label': ariaLabel,
}: ContextMenuProps) => {
  /** `drawer-dropdown` makes the button open a dialog below desktop width. */
  const ctrl = useDropdownMenuController({ id, popup: 'menu', variant: 'drawer-dropdown' });
  const isDesktop = useIsDesktop();
  const { languageCode } = useRootContext();
  const texts = getTexts(languageCode);
  const triggerName = title || texts.title;
  const sheetHeading = heading || label || texts.heading;
  /** The tooltip script rewrites aria-label unless it equals the tooltip, so the full name uses aria-labelledby. */
  const fullName = ariaLabel ?? (label ? `${triggerName}: ${label}` : undefined);
  const nameId = useId();
  const headingId = useId();

  const prevOpenRef = useRef(ctrl.open);
  useEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = ctrl.open;
    if (!wasOpen || ctrl.open) return;
    const trigger = ctrl.triggerRef.current;
    const tooltip = trigger?.getAttribute('data-tooltip');
    if (!trigger || tooltip == null) return;
    trigger.removeAttribute('data-tooltip');
    const raf = requestAnimationFrame(() => trigger.setAttribute('data-tooltip', tooltip));
    return () => cancelAnimationFrame(raf);
  }, [ctrl.open, ctrl.triggerRef]);

  /** Hide the tooltip on tap, so it doesn't flash before the menu opens. */
  const tapTooltipRef = useRef<string | null>(null);
  const onTriggerPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    tapTooltipRef.current = null;
    if (event.pointerType === 'mouse') return;
    tapTooltipRef.current = event.currentTarget.getAttribute('data-tooltip');
    event.currentTarget.removeAttribute('data-tooltip');
  };
  const onTriggerPointerCancel = (event: React.PointerEvent<HTMLElement>) => {
    if (tapTooltipRef.current == null) return;
    event.currentTarget.setAttribute('data-tooltip', tapTooltipRef.current);
    tapTooltipRef.current = null;
  };

  const itemsWithToggle = useMemo(() => {
    return items.map((item) => ({
      ...item,
      onClick: () => {
        ctrl.setOpen(false);
        item.onClick?.();
      },
    }));
  }, [items, ctrl]);

  const trigger = (
    <Tooltip content={ctrl.open ? '' : triggerName}>
      <Button
        ref={ctrl.triggerRef as React.Ref<HTMLButtonElement>}
        icon
        variant="ghost"
        rounded
        size="xs"
        aria-label={triggerName}
        aria-labelledby={fullName ? nameId : undefined}
        onClick={() => ctrl.toggleMenu()}
        onPointerDown={onTriggerPointerDown}
        onPointerCancel={onTriggerPointerCancel}
        {...ctrl.triggerProps}
        color={color}
      >
        <MenuElipsisHorizontalIcon aria-hidden="true" />
        {fullName && (
          <span id={nameId} className="ds-sr-only">
            {fullName}
          </span>
        )}
      </Button>
    </Tooltip>
  );

  if (!isDesktop) {
    return (
      <div id={`${ctrl.menuId}-root`} className={styles.root}>
        {trigger}
        <DsDialog
          id={ctrl.panelId}
          placement="bottom"
          closedby="any"
          open={ctrl.open}
          onClose={() => ctrl.setOpen(false)}
          closeButton={texts.close}
          aria-labelledby={headingId}
          className={styles.sheet}
          data-color={color}
        >
          <DsDialog.Block>
            <Heading id={headingId} size="md" maxRows={2}>
              {sheetHeading}
            </Heading>
          </DsDialog.Block>
          <DsDialog.Block className={styles.body}>
            <Menu groups={groups} items={itemsWithToggle} maxLevels={1} open={ctrl.open} a11yMode="list" />
          </DsDialog.Block>
        </DsDialog>
      </div>
    );
  }

  return (
    <Dropdown
      backdrop={false}
      color={color}
      trigger={trigger}
      open={ctrl.open}
      onClose={() => ctrl.setOpen(false)}
      placement={placement}
      {...ctrl.dropdownProps}
      variant="dropdown"
    >
      <Menu
        groups={groups}
        items={itemsWithToggle}
        maxLevels={1}
        keyboardEvents={ctrl.open}
        open={ctrl.open}
        a11yMode="menu"
        {...ctrl.listProps}
        aria-labelledby={fullName ? nameId : ctrl.triggerId}
      />
    </Dropdown>
  );
};

// TODO: Move to a common texts files when i18next is added
// This is only a temporary solution for providing texts in different languages in a very simple POC
const getTexts = (languageCode: string | undefined) => {
  switch (languageCode) {
    case 'nb':
      return {
        title: 'Åpne meny',
        heading: 'Meny',
        close: 'Lukk',
      };
    case 'nn':
      return {
        title: 'Opne meny',
        heading: 'Meny',
        close: 'Lukk',
      };
    default:
      return {
        title: 'Open menu',
        heading: 'Menu',
        close: 'Close',
      };
  }
};
