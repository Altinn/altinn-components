import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { QueryLabel } from '../';
import { SearchField, type SearchFieldProps } from './SearchField';

const meta = {
  title: 'Forms/SearchField',
  component: SearchField,
  tags: ['autodocs'],
  parameters: {},
  args: {
    name: 'search',
    placeholder: 'Søk',
  },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Søk',
  },
};

export const HiddenLabel: Story = {
  args: {
    label: 'Search',
    hideLabel: true,
    placeholder: 'Søk',
  },
};

export const ClearButton: Story = {
  args: {
    placeholder: 'Søk',
    value: 'Test',
    onClear: () => {
      console.log('Clear');
    },
  },
};

export const DebouncedQuery = (args: SearchFieldProps) => {
  const [q, setQ] = useState('');

  function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
      // Set a timer to update the value after the delay
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      // If the value changes (user types again), clear the previous timer
      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);

    return debouncedValue;
  }

  // Use the hook with a 500ms delay
  const debouncedQuery = useDebounce(q, 500);

  // We are "loading" if the current text hasn't caught up to the debounced text
  // OR if an actual API call is in progress (args.loading)
  const isTyping = q !== debouncedQuery;
  const loading = isTyping;

  useEffect(() => {
    if (debouncedQuery) {
      console.log('Triggering API search for:', debouncedQuery);
      // Perform your fetch/search logic here
    }
  }, [debouncedQuery]);

  return (
    <SearchField
      {...args}
      loading={loading}
      value={q}
      onChange={(e) => setQ(e.target.value)}
      onClear={() => setQ('')}
    />
  );
};

export const Controlled = (args: SearchFieldProps) => {
  const [q, setQ] = useState('');

  return <SearchField {...args} value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ('')} />;
};

export const Collapsible = (args: SearchFieldProps) => {
  const [q, setQ] = useState('');

  return (
    <SearchField {...args} collapsible value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ('')} />
  );
};

export const Autocomplete = (args: SearchFieldProps) => {
  const [q, setQ] = useState('');

  const menu = {
    open: q.length >= 1,
    onClose: () => {
      console.log('Close');
    },
    groups: {
      '1': {
        title: '',
      },
      '2': {
        title: 'Lagrede søk',
      },
    },
    items: [
      {
        groupId: '1',
        title: 'Nytt søk',
        label: <QueryLabel params={[{ type: 'search', value: q, label: q }]} />,
        linkIcon: true,
      },
      {
        groupId: '1',
        title: 'Nytt søk + filter',
        label: (
          <QueryLabel
            params={[
              { type: 'search', value: q, label: q },
              { type: 'filter', value: 'Test', label: '2 filter' },
            ]}
          />
        ),
        linkIcon: true,
      },
      {
        groupId: '2',
        title: 'Lagret søk 1',
        label: (
          <QueryLabel
            params={[
              { type: 'search', value: q, label: 'Skattemelding' },
              { type: 'filter', value: 'Test', label: '2 filter' },
            ]}
          />
        ),
        linkIcon: true,
      },
      {
        groupId: '2',
        title: 'Lagret søk 2',
        label: <QueryLabel params={[{ type: 'filter', value: 'Test', label: 'Skatteetaten' }]} />,
        linkIcon: true,
      },
    ],
  };

  return (
    <SearchField {...args} value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ('')} menu={menu} />
  );
};

/** The field controls the list of suggestions, which has a name also when the app gives none. */
export const AutocompleteIsLinked = {
  parameters: { screenshot: { skip: true } },
  render: (args: SearchFieldProps) => <Autocomplete {...args} id="linked-search" />,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const combobox = canvas.getByRole('combobox');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).not.toHaveAttribute('aria-controls');

    await userEvent.type(combobox, 's');
    await waitFor(() => expect(combobox).toHaveAttribute('aria-expanded', 'true'));

    const listbox = doc.getElementById(combobox.getAttribute('aria-controls') ?? '');
    expect(listbox).toHaveAttribute('role', 'listbox');
    expect(listbox).toBe(canvas.getByRole('listbox'));
    expect(listbox).toHaveAccessibleName('Forslag');

    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(combobox.getAttribute('aria-activedescendant')).toBeTruthy());
    const active = doc.getElementById(combobox.getAttribute('aria-activedescendant') ?? '');
    expect(active).toHaveAttribute('role', 'option');
    expect(listbox?.contains(active ?? null)).toBe(true);

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(combobox).toHaveAttribute('aria-expanded', 'false'));
  },
};
