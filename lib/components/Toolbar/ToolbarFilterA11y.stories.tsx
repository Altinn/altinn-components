import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Toolbar } from './Toolbar';
import { ToolbarFilter, type ToolbarFilterProps } from './ToolbarFilter';
import { ToolbarMenu } from './ToolbarMenu';
import { inboxFilters } from './example.data';
import type { FilterState } from './useFilter';

const meta = {
  title: 'Toolbar/ToolbarFilter (a11y)',
  component: ToolbarFilter,
} satisfies Meta<typeof ToolbarFilter>;

export default meta;

const filters: ToolbarFilterProps['filters'] = [
  {
    name: 'partyScope',
    label: 'Velg aktør',
    title: 'Velg aktør',
    items: [
      { role: 'radio', name: 'partyScope', value: 'ALL_PARTIES', title: 'Alle aktører' },
      { role: 'radio', name: 'partyScope', value: 'PERSONS', title: 'Personer' },
    ],
  },
  {
    name: 'status',
    label: 'Status',
    title: 'Status',
    items: [
      { role: 'checkbox', name: 'status', value: 'unread', title: 'Ulest' },
      { role: 'checkbox', name: 'status', value: 'requires-action', title: 'Krever handling' },
    ],
  },
];

/** Focus moves to the active option itself. */
const activeOption = (list: HTMLElement) => {
  const active = list.ownerDocument.activeElement as HTMLElement | null;
  return active && list.contains(active) ? active : null;
};
const hasFocusInside = (el: HTMLElement) => el.contains(el.ownerDocument.activeElement);

export const TriggerButtonAria = {
  render: () => (
    <Toolbar>
      <ToolbarFilter filters={filters} />
    </Toolbar>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;

    const partyBtn = await canvas.findByRole('button', { name: /Velg aktør/i });

    expect(partyBtn).toHaveAttribute('aria-haspopup', 'listbox');
    expect(partyBtn).toHaveAttribute('aria-expanded', 'false');
    expect(partyBtn).not.toHaveAttribute('aria-controls');

    await userEvent.click(partyBtn);
    await waitFor(() => expect(partyBtn).toHaveAttribute('aria-expanded', 'true'));
    const controls = partyBtn.getAttribute('aria-controls');
    expect(controls).toBe('toolbar-filter-menu-partyScope-listbox');
    const listbox = doc.getElementById(controls!) as HTMLElement;
    expect(listbox.getAttribute('role')).toBe('listbox');
    expect(listbox).toHaveAccessibleName('Velg aktør');
    expect(listbox).not.toHaveAttribute('aria-multiselectable');
    expect(within(listbox).getAllByRole('option')).toHaveLength(2);

    expect(doc.querySelectorAll('[role="menu"], [role="menuitemradio"], [role="menuitemcheckbox"]')).toHaveLength(0);
    expect(listbox.closest('[role="dialog"]')).toBeNull();

    const statusBtn = await canvas.findByRole('button', { name: /^Status/i });
    await userEvent.click(statusBtn);
    await waitFor(() => expect(statusBtn).toHaveAttribute('aria-controls', 'toolbar-filter-menu-status-listbox'));
    expect(statusBtn.getAttribute('aria-controls')).not.toBe(controls);
    expect(doc.getElementById('toolbar-filter-menu-status-listbox')).toHaveAttribute('aria-multiselectable', 'true');
  },
};

export const ListboxKeyboard = {
  parameters: { screenshot: { skip: true } },
  render: () => {
    const [filterState, setFilterState] = useState<FilterState>({});
    return (
      <Toolbar>
        <ToolbarFilter filters={filters} filterState={filterState} onFilterStateChange={setFilterState} />
      </Toolbar>
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;

    const statusBtn = await canvas.findByRole('button', { name: /^Status/i });
    await userEvent.click(statusBtn);

    const listbox = await waitFor(() => doc.getElementById('toolbar-filter-menu-status-listbox') as HTMLElement);
    await waitFor(() => expect(hasFocusInside(listbox)).toBe(true));
    await waitFor(() => expect(activeOption(listbox)).toHaveTextContent('Ulest'));
    expect(activeOption(listbox)).toHaveAttribute('role', 'option');

    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeOption(listbox)).toHaveTextContent('Krever handling'));
    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(activeOption(listbox)).toHaveTextContent('Ulest'));
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(activeOption(listbox)).toHaveTextContent('Krever handling'));
    await userEvent.keyboard('u');
    await waitFor(() => expect(activeOption(listbox)).toHaveTextContent('Ulest'));

    await userEvent.keyboard(' ');
    await waitFor(() =>
      expect(within(listbox).getByRole('option', { name: 'Ulest' })).toHaveAttribute('aria-selected', 'true'),
    );
    expect(statusBtn).toHaveAttribute('aria-expanded', 'true');

    const requiresAction = within(listbox).getByRole('option', { name: 'Krever handling' });
    await userEvent.click(requiresAction);
    await waitFor(() => expect(requiresAction).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(requiresAction).toHaveAttribute('aria-selected', 'false'));
    listbox.focus();

    await userEvent.tab();
    await waitFor(() => expect(statusBtn).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(statusBtn).toHaveFocus());

    const partyBtn = await canvas.findByRole('button', { name: /Velg aktør/i });
    await userEvent.click(partyBtn);
    const partyList = await waitFor(() => doc.getElementById('toolbar-filter-menu-partyScope-listbox') as HTMLElement);
    await waitFor(() => expect(hasFocusInside(partyList)).toBe(true));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeOption(partyList)).toHaveTextContent('Personer'));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(partyBtn).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(partyBtn).toHaveFocus());
  },
};

export const LongListFollowsTheKeys = {
  parameters: { screenshot: { skip: true } },
  render: () => (
    <Toolbar>
      <ToolbarMenu
        id="long"
        label="Velg"
        title="Velg nummer"
        items={Array.from({ length: 40 }, (_, i) => ({ id: `n-${i}`, title: `Nummer ${i + 1}` }))}
      />
    </Toolbar>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;

    const button = await canvas.findByRole('button', { name: 'Velg nummer: Velg' });
    await userEvent.click(button);

    const listbox = within(doc.body).getByRole('listbox', { name: 'Velg nummer' });
    const panel = doc.getElementById('long-panel') as HTMLElement;
    await waitFor(() => expect(hasFocusInside(listbox)).toBe(true));

    expect(panel.scrollHeight).toBeGreaterThan(panel.clientHeight);

    const expectActiveInView = async (name: string) =>
      waitFor(() => {
        const active = activeOption(listbox) as HTMLElement;
        expect(active).toHaveTextContent(name);
        const activeRect = active.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();
        expect(activeRect.top).toBeGreaterThanOrEqual(panelRect.top - 1);
        expect(activeRect.bottom).toBeLessThanOrEqual(panelRect.bottom + 1);
      });

    await userEvent.keyboard('{End}');
    await expectActiveInView('Nummer 40');
    expect(panel.scrollTop).toBeGreaterThan(0);
    await userEvent.keyboard('{Home}');
    await expectActiveInView('Nummer 1');
    for (let i = 0; i < 25; i++) {
      await userEvent.keyboard('{ArrowDown}');
    }
    await expectActiveInView('Nummer 26');

    // The closed panel renders no options, so the list is a new one.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(button).toHaveAttribute('aria-expanded', 'false'));
    expect(listbox).not.toBeInTheDocument();
    await userEvent.click(button);
    const reopened = within(doc.body).getByRole('listbox', { name: 'Velg nummer' });
    await waitFor(() => expect(hasFocusInside(reopened)).toBe(true));
    expect(panel.scrollTop).toBe(0);
    await waitFor(() => expect(activeOption(reopened)).toHaveTextContent('Nummer 1'));
  },
};

/** A closed searchable picker renders no search field and no list, so nothing says it is expanded. */
export const SearchableMenuIsOnlyExpandedWhenOpen = {
  parameters: { screenshot: { skip: true } },
  render: () => (
    <Toolbar>
      <ToolbarMenu
        id="party-picker"
        label="Firma AS"
        title="Endre aktør"
        searchable
        items={[
          { id: 'firma', title: 'Firma AS' },
          { id: 'annet', title: 'Annet AS' },
        ]}
      />
    </Toolbar>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const doc = canvasElement.ownerDocument;
    const button = await within(canvasElement).findByRole('button', { name: 'Endre aktør: Firma AS' });

    expect(doc.querySelector('[role="combobox"][aria-expanded="true"]')).toBeNull();
    expect(doc.getElementById('party-picker-listbox')).toBeNull();

    await userEvent.click(button);
    const combobox = await within(doc.body).findByRole('combobox');
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    const listbox = doc.getElementById(combobox.getAttribute('aria-controls') ?? '');
    expect(listbox).toHaveAttribute('role', 'listbox');
    await waitFor(() => expect(combobox).toHaveFocus());

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(button).toHaveFocus());
    expect(doc.querySelector('[role="combobox"][aria-expanded="true"]')).toBeNull();
  },
};

/** A disabled picker has the same name as an enabled one. */
export const DisabledMenuKeepsItsPurpose = {
  parameters: { screenshot: { skip: true } },
  render: () => (
    <Toolbar>
      <ToolbarMenu
        id="enabled-picker"
        label="Firma AS"
        title="Endre aktør"
        items={[{ id: 'firma', title: 'Firma AS' }]}
      />
      <ToolbarMenu
        id="disabled-picker"
        label="Firma AS"
        title="Endre aktør"
        disabled
        items={[{ id: 'firma', title: 'Firma AS' }]}
      />
    </Toolbar>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const buttons = within(canvasElement).getAllByRole('button', { name: 'Endre aktør: Firma AS' });
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toBeEnabled();
    expect(buttons[1]).toBeDisabled();
  },
};

export const SearchableFilterIsDialog = {
  parameters: { screenshot: { skip: true } },
  render: () => (
    <Toolbar>
      <ToolbarFilter
        filters={[
          {
            name: 'owner',
            label: 'Tjenesteeier',
            title: 'Velg tjenesteeier',
            searchable: true,
            search: { name: 'owner-search', placeholder: 'Søk' },
            items: [
              { role: 'checkbox', name: 'owner', value: 'skatt', title: 'Skatteetaten' },
              { role: 'checkbox', name: 'owner', value: 'nav', title: 'NAV' },
            ],
          },
        ]}
      />
    </Toolbar>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;

    const button = await canvas.findByRole('button', { name: /Tjenesteeier/i });
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button);

    const dialog = await within(doc.body).findByRole('dialog', { name: 'Velg tjenesteeier' });
    expect(button).toHaveAttribute('aria-controls', dialog.id);
    expect(dialog).not.toHaveAttribute('aria-modal');

    const input = within(dialog).getByRole('combobox', { name: 'Søk' });
    const listbox = within(dialog).getByRole('listbox');
    await waitFor(() => expect(input).toHaveFocus());
    expect(input).toHaveAttribute('aria-controls', listbox.id);
    expect(listbox.id).toBe('toolbar-filter-menu-owner-listbox');
    expect(doc.querySelectorAll('[role="menu"]')).toHaveLength(0);

    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(input.getAttribute('aria-activedescendant')).toBeTruthy());
    await userEvent.keyboard('n a');
    expect(input).toHaveValue('n a');
    await userEvent.clear(input);

    input.focus();
    await userEvent.tab();
    await waitFor(() => expect(button).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(button).toHaveFocus());
  },
};

export const FullscreenIsModalDialog = {
  globals: {
    viewport: { value: 'mobile1' },
  },
  // storycap captures after the viewport has been reset, so a baseline here would show the desktop rendering.
  parameters: { screenshot: { skip: true } },
  render: () => (
    <Toolbar>
      <ToolbarFilter filters={filters} />
    </Toolbar>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;

    expect(window.innerWidth).toBeLessThan(1024);

    const statusBtn = await canvas.findByRole('button', { name: /^Status/i });
    expect(statusBtn).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(statusBtn);

    const dialog = await within(doc.body).findByRole('dialog', { name: 'Status' });
    expect(dialog.tagName).toBe('DIALOG');
    expect(dialog.matches(':modal')).toBe(true);
    expect(statusBtn).toHaveAttribute('aria-controls', dialog.id);
    const listbox = within(dialog).getByRole('listbox');
    await waitFor(() => expect(hasFocusInside(listbox)).toBe(true));

    statusBtn.focus();
    expect(statusBtn).not.toHaveFocus();
    expect(hasFocusInside(listbox)).toBe(true);

    // The browser keeps Tab inside a modal dialog, but a synthetic Tab does not, so it is not checked.
    expect(statusBtn).toHaveAttribute('aria-expanded', 'true');

    await userEvent.click(within(dialog).getByRole('button', { name: /Lukk|Close/ }));
    await waitFor(() => expect(statusBtn).toHaveAttribute('aria-expanded', 'false'));

    expect(dialog.matches(':modal')).toBe(false);
    await waitFor(() => expect(statusBtn).toHaveFocus());
  },
};

export const AddMenuItemIdsAreUnique = {
  render: () => (
    <Toolbar>
      <ToolbarFilter
        filters={inboxFilters.map((f) => ({ ...f, removable: true }))}
        filterState={{ status: ['requires-action'] }}
      />
    </Toolbar>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;

    await userEvent.click(await canvas.findByRole('button', { name: /Legg til/i }));
    await waitFor(() => expect(doc.querySelector('#tool-filter-add [role="menuitem"]')).toBeTruthy());

    const items = [...doc.querySelectorAll('#tool-filter-add [role="menuitem"]')] as HTMLElement[];
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(doc.querySelectorAll(`[id="${CSS.escape(item.id)}"]`).length).toBe(1);
    }
  },
};

export const RemovingFiltersMovesFocusAndSaysSo = {
  parameters: { screenshot: { skip: true } },
  render: () => {
    const [filterState, setFilterState] = useState<FilterState>({ partyScope: ['PERSONS'], status: ['unread'] });
    return (
      <Toolbar>
        <ToolbarFilter
          filters={filters.map((f) => ({ ...f, removable: true }))}
          filterState={filterState}
          onFilterStateChange={setFilterState}
        />
      </Toolbar>
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;

    expect(await canvas.findByRole('button', { name: 'Fjern filter: Status' })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Fjern filter: Velg aktør' }));
    const status = await canvas.findByRole('button', { name: /^Filter fjernet: Velg aktør\. Status/ });
    await waitFor(() => expect(status).toHaveFocus());

    await userEvent.tab();
    expect(status).toHaveAccessibleName(/^Status/);

    await userEvent.click(canvas.getByRole('button', { name: 'Nullstill' }));
    const add = await waitFor(() => doc.getElementById('tool-filter-add-trigger') as HTMLElement);
    await waitFor(() => expect(add).toHaveFocus());
    expect(add).toHaveAccessibleName(/^Alle filtre er fjernet\. Legg til filter/);
  },
};
