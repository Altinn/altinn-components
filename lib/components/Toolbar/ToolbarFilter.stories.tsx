import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../Button';
import { Section } from '../Page';
import { SelectDateFilter } from './SelectDateFilter';
import { Toolbar } from './Toolbar.tsx';
import { ToolbarFilter, type ToolbarFilterProps } from './ToolbarFilter';
import { inboxFilters, timeFilter } from './example.data';
import { useInboxFilter } from './example.hooks';
import type { FilterState } from './useFilter';

const meta = {
  title: 'Toolbar/ToolbarFilter',
  component: ToolbarFilter,
  parameters: {},
  args: {},
} satisfies Meta<typeof ToolbarFilter>;

export default meta;

export const Controlled = () => {
  const [filterState, setFilterState] = useState<ToolbarFilterProps['filterState']>({});
  const filters = inboxFilters.map((item) => ({ ...item, removable: true }));
  return (
    <Toolbar>
      <ToolbarFilter
        addLabel="Legg til filter"
        getFilterLabel={(name) => filterState?.[name]?.join(',') || 'Choose ' + name}
        filterState={filterState}
        onFilterStateChange={setFilterState}
        filters={filters}
      />
      <Button onClick={() => setFilterState({})}>Reset</Button>
    </Toolbar>
  );
};

export const Removable = () => {
  const inboxFilter = useInboxFilter({
    filters: inboxFilters?.map((item) => ({ ...item, removable: true })),
    defaultFilterState: { status: ['requires-action'], unread: ['true'] },
  });
  return (
    <Toolbar>
      <ToolbarFilter {...inboxFilter} />
    </Toolbar>
  );
};

export const AccountFilter = () => {
  const filters = [
    {
      name: 'partyScope',
      label: 'Legg til filter',
      title: 'Velg aktør',
      items: [
        {
          role: 'radio',
          name: 'partyScope',
          groupId: '1',
          label: 'Alle aktører',
          value: 'ALL_PARTIES',
        },
        {
          role: 'radio',
          name: 'partyScope',
          groupId: '2',
          label: 'Personer',
          value: 'PERSONS',
        },
        {
          role: 'radio',
          name: 'partyScope',
          groupId: '2',
          label: 'Virksomheter',
          value: 'COMPANIES',
        },
      ],
    },
  ];
  return (
    <Toolbar>
      <ToolbarFilter filters={filters} addLabel="Legg til filter" />
    </Toolbar>
  );
};

export const Datepicker = () => {
  const inboxFilter = useInboxFilter({
    filters: [{ ...timeFilter, as: SelectDateFilter }],
    defaultFilterState: {},
  });
  return (
    <Toolbar>
      <ToolbarFilter {...inboxFilter} />
      <Section margin="section">State: {JSON.stringify(inboxFilter.filterState)}</Section>
    </Toolbar>
  );
};

export const RemovingAFilterClearsAllItsValues = {
  parameters: { screenshot: { skip: true } },
  render: () => {
    const [filterState, setFilterState] = useState<FilterState>({
      status: [],
      unread: ['true'],
      time: ['fromAndToDate'],
      fromDate: ['2026-01-01'],
      toDate: ['2026-01-31'],
      content: [],
      drafts: ['true'],
    });
    return (
      <Toolbar>
        <ToolbarFilter
          filters={inboxFilters.map((item) => ({ ...item, removable: true }))}
          filterState={filterState}
          onFilterStateChange={setFilterState}
        />
        <output data-testid="state">{JSON.stringify(filterState)}</output>
      </Toolbar>
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    expect(await canvas.findByRole('button', { name: 'Nullstill' })).toBeInTheDocument();

    // Status keeps «Ulest» under `unread`, Dato keeps its dates under `fromDate` and `toDate`,
    // and Inneholder keeps each option under its own name. Removed last to first.
    for (let i = 0; i < 3; i++) {
      const removeButtons = canvas.getAllByRole('button', { name: /^Fjern filter/ });
      await userEvent.click(removeButtons[removeButtons.length - 1]);
    }

    await waitFor(() => expect(canvas.queryAllByRole('button', { name: /^Fjern filter/ })).toHaveLength(0));
    expect(JSON.parse(canvas.getByTestId('state').textContent ?? '{}')).toEqual({});
    expect(canvas.queryByRole('button', { name: 'Nullstill' })).not.toBeInTheDocument();
  },
};
