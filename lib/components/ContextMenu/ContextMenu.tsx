import { MenuElipsisHorizontalIcon } from '@navikt/aksel-icons';
import { useEffect, useId, useMemo, useRef } from 'react';
import { Button } from '../Button';
import { Dropdown, type DropdownProps } from '../Dropdown';
import { Menu, type MenuItemColor, type MenuProps } from '../Menu';
import { useDropdownMenuController } from '../Menu/useDropdownMenuController.tsx';
import { useRootContext } from '../RootProvider';
import { Tooltip } from '../Tooltip';

export interface ContextMenuProps extends MenuProps {
  id?: string;
  /** Tooltip on the button. Default «Åpne meny». */
  title?: string;
  /** What the menu belongs to, added to the button name: «Åpne meny: Skattemelding 2024». */
  label?: string;
  /** Heading of the full screen menu below desktop width. Default `label`, else «Meny». */
  heading?: string;
  placement?: DropdownProps['placement'];
  /**
   * Replaces the whole name of the button, so «Åpne meny», the text in the tooltip, is not part of it.
   * @deprecated Use `label`, which keeps «Åpne meny» in the name: «Åpne meny: <label>».
   */
  'aria-label'?: string;
  color?: MenuItemColor;
}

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
  /** Full screen with a heading and a close button below desktop width, like the toolbar filters. */
  const ctrl = useDropdownMenuController({ id, popup: 'menu', variant: 'drawer-dropdown' });
  const { languageCode } = useRootContext();
  const texts = getTexts(languageCode);
  const triggerName = title || texts.title;
  const dropdownTitle = heading || label || texts.heading;
  /** The tooltip script rewrites aria-label unless it equals the tooltip, so the full name uses aria-labelledby. */
  const fullName = ariaLabel ?? (label ? `${triggerName}: ${label}` : undefined);
  const nameId = useId();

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

  return (
    <Dropdown
      backdrop={false}
      color={color}
      trigger={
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
      }
      open={ctrl.open}
      onClose={() => ctrl.setOpen(false)}
      title={dropdownTitle}
      placement={placement}
      {...ctrl.dropdownProps}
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
      };
    case 'nn':
      return {
        title: 'Opne meny',
        heading: 'Meny',
      };
    default:
      return {
        title: 'Open menu',
        heading: 'Menu',
      };
  }
};
