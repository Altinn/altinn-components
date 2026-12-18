import { ArchiveIcon, ArrowRedoIcon, ClockDashedIcon, EyeClosedIcon, TrashIcon } from '@navikt/aksel-icons';
import { TeddyBearIcon } from '@navikt/aksel-icons';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { inboxSearchResults } from '../../../examples';
import { DialogListItem, type DialogListItemProps, List, ListItem, type ListItemProps } from '../index.ts';
import { ContextMenu, type ContextMenuProps } from './';

const meta = {
  title: 'Menu/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs'],
  parameters: {},
  args: {
    placement: 'left',
    color: 'person',
    items: [
      {
        id: '1',
        groupId: '1',
        icon: ArrowRedoIcon,
        title: 'Del og gi tilgang',
        onClick: () => console.log('Del og gi tilgang clicked'),
      },
      {
        id: '2',
        groupId: '1',
        icon: EyeClosedIcon,
        title: 'Marker som ny',
      },
      {
        id: '3',
        groupId: '2',
        icon: ArchiveIcon,
        title: 'Flytt til arkiv',
      },
      {
        id: '4',
        groupId: '2',
        icon: TrashIcon,
        title: 'Flytt til papirkurv',
      },
      {
        id: '5',
        groupId: '3',
        icon: ClockDashedIcon,
        title: 'Aktivitetslogg',
      },
    ],
  },
} satisfies Meta<typeof ContextMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: 'context-menu-default',
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // open the context menu
    const canvas = within(canvasElement);
    // menu items are rendered via a React portal into document.body
    const body = within(document.body);
    // the button is rendered anew when the menu opens and closes, so look it up each time
    const getButton = () => canvas.getByRole('button');
    await userEvent.click(getButton());

    const menu = await body.findByRole('menu');
    await expect(document.querySelectorAll('[role="menu"]')).toHaveLength(1);
    await expect(menu.closest('[role="dialog"]')).toBeNull();
    const panel = menu.closest('[popover]') as HTMLElement;
    await expect(panel.matches(':popover-open')).toBe(true);
    await expect(panel.matches(':modal')).toBe(false);
    await expect(getButton()).toHaveAttribute('aria-haspopup', 'menu');
    await expect(getButton()).toHaveAttribute('aria-expanded', 'true');
    await expect(getButton()).toHaveAttribute('aria-controls', menu.id);
    await expect(menu).toHaveAttribute('aria-labelledby', getButton().id);

    const activeItem = () => document.activeElement as HTMLElement;
    await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true));
    await expect(menu).not.toHaveAttribute('aria-activedescendant');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await expect(activeItem()).toHaveAttribute('role', 'menuitem');

    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Marker som ny'));
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Aktivitetslogg'));
    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await userEvent.keyboard('f');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Flytt til arkiv'));
    await userEvent.keyboard('f');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Flytt til papirkurv'));

    await userEvent.tab();
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(getButton()).toHaveFocus());

    await userEvent.click(getButton());
    await body.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(getButton()).toHaveFocus());

    await userEvent.click(getButton());
    await waitFor(() => expect(body.getByRole('menu').contains(document.activeElement)).toBe(true));
    await userEvent.keyboard(' ');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());

    // open the context menu again and close by clicking outside
    await userEvent.click(getButton());
    await userEvent.click(canvasElement);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();

    // open the context menu again and select an item
    await userEvent.click(getButton());
    const item = body.getByText('Flytt til arkiv');
    await userEvent.click(item);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();
  },
};

/**
 * Below desktop width the menu opens as a bottom sheet (Designsystemet's Dialog) with a heading and a close button.
 * The actions are a plain list of buttons, reached with Tab, without arrow keys.
 */
export const BottomSheetOnMobile: Story = {
  globals: {
    viewport: { value: 'mobile1' },
  },
  // storycap captures after the viewport has been reset, so a baseline here would show the desktop rendering.
  parameters: { screenshot: { skip: true } },
  render: (args: ContextMenuProps) => (
    <List>
      <ListItem
        title="Heading from label"
        controls={<ContextMenu {...args} id="menu-label" label="Skattemelding 2024" />}
      />
      <ListItem
        title="Heading from heading"
        controls={<ContextMenu {...args} id="menu-heading" label="Skattemelding 2024" heading="Valg for meldingen" />}
      />
      <ListItem title="Fallback heading" controls={<ContextMenu {...args} id="menu-fallback" />} />
    </List>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const doc = canvasElement.ownerDocument;
    const body = within(doc.body);
    // The button is rendered anew when the menu opens and closes, so it is looked up each time.
    const getButton = (id: string) => doc.getElementById(`${id}-trigger`) as HTMLElement;
    // The sheet fades in from opacity 0, so it counts as hidden until its animation has finished.
    const findSheet = async (name: string | RegExp) => {
      const sheet = await body.findByRole('dialog', { name });
      await Promise.all(sheet.getAnimations().map((animation) => animation.finished));
      return sheet;
    };

    await expect(window.innerWidth).toBeLessThan(1024);

    // The heading is the label, Tab moves between the actions, and the close button closes the sheet.
    const button = () => getButton('menu-label');
    await expect(button()).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button());

    const dialog = await findSheet('Skattemelding 2024');
    await expect(dialog.tagName).toBe('DIALOG');
    await expect(dialog.matches(':modal')).toBe(true);
    await expect(dialog).toHaveAttribute('data-placement', 'bottom');
    await expect(button()).toHaveAttribute('aria-controls', dialog.id);
    await expect(within(dialog).getByRole('heading', { name: 'Skattemelding 2024' })).toBeVisible();

    // A plain list of buttons: no menu roles, and no item marked as active.
    await expect(within(dialog).queryByRole('menu')).toBeNull();
    await expect(within(dialog).queryByRole('menuitem')).toBeNull();
    await expect(within(dialog).getAllByRole('listitem')).toHaveLength(5);
    await expect(within(dialog).getByRole('button', { name: 'Del og gi tilgang' })).toBeVisible();
    await expect(dialog.querySelector('[data-active="true"]')).toBeNull();

    // The dialog puts focus on its close button. Arrow keys do nothing, Tab moves to the first action.
    const closeButton = within(dialog).getByRole('button', { name: /Lukk|Close/ });
    await waitFor(() => expect(closeButton).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await expect(closeButton).toHaveFocus();
    await expect(dialog.querySelector('[data-active="true"]')).toBeNull();
    await userEvent.tab();
    await expect(within(dialog).getByRole('button', { name: 'Del og gi tilgang' })).toHaveFocus();

    await userEvent.click(closeButton);
    await waitFor(() => expect(button()).toHaveAttribute('aria-expanded', 'false'));
    await expect(dialog.matches(':modal')).toBe(false);
    await waitFor(() => expect(button()).toHaveFocus());

    // `heading` overrides the label, and choosing an item closes the sheet.
    const overridden = () => getButton('menu-heading');
    await userEvent.click(overridden());
    const overriddenDialog = await findSheet('Valg for meldingen');
    await userEvent.click(within(overriddenDialog).getByText('Flytt til arkiv'));
    await waitFor(() => expect(overridden()).toHaveAttribute('aria-expanded', 'false'));
    await expect(overriddenDialog.matches(':modal')).toBe(false);

    // Without a label or heading, the heading is «Meny», and a tap on the dimmed page above the sheet closes it.
    const fallback = () => getButton('menu-fallback');
    await userEvent.click(fallback());
    const fallbackDialog = await findSheet(/^(Meny|Menu)$/);
    const abovePanel = { clientX: 10, clientY: 10 };
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: fallbackDialog, coords: abovePanel },
      { keys: '[/MouseLeft]', target: fallbackDialog, coords: abovePanel },
    ]);
    await waitFor(() => expect(fallback()).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(fallback()).toHaveFocus());
    // A synthetic Escape does not reach the native dialog, so Escape is not checked here.

    // Safari doesn't focus a button when it is pressed, so focus stays on a container such as <main>,
    // and the dialog gives focus back to that container when it closes. Focus still returns to «…».
    canvasElement.tabIndex = -1;
    canvasElement.focus();
    button().click();
    const safariSheet = await findSheet('Skattemelding 2024');
    await expect(button()).not.toHaveFocus();
    within(safariSheet)
      .getByRole('button', { name: /^(Lukk|Close)$/ })
      .click();
    await waitFor(() => expect(button()).toHaveFocus());
    canvasElement.removeAttribute('tabindex');
  },
};

export const ListControls: Story = {
  render: (args: ContextMenuProps) => (
    <List>
      <ListItem
        title="As badge"
        icon={TeddyBearIcon as ListItemProps['icon']}
        linkIcon
        badge={<ContextMenu {...args} placement="right" id="menu-1" />}
      />
      <ListItem
        title="As controls"
        icon={TeddyBearIcon as ListItemProps['icon']}
        controls={<ContextMenu {...args} placement="right" id="menu-2" />}
      />
    </List>
  ),
};

export const DialogControls: Story = {
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;

    return (
      <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>
    );
  },
};
