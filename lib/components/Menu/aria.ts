export function pickAriaProps(obj: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (key.startsWith('aria-') && value !== undefined) out[key] = value;
  }
  return out;
}

/** The menu role of an item. Checkboxes and radios keep their kind, anything else, like `datepicker`, is a `menuitem`. */
export const toMenuItemRole = (role?: string) => {
  if (role === 'checkbox' || role === 'menuitemcheckbox') return 'menuitemcheckbox';
  if (role === 'radio' || role === 'menuitemradio') return 'menuitemradio';
  return 'menuitem';
};

/** More than one option can be selected as soon as one is a checkbox, also when mixed with radios. */
export const isMultiSelectable = (items: { role?: string }[]) => items.some((item) => item.role === 'checkbox');

/** Index of the group whose title names the whole list: the only titled group, and the first. -1 if none. */
export const findListTitleIndex = (groups: ({ title?: string; hidden?: boolean } | undefined)[]) => {
  const visible = groups.map((group, index) => ({ group, index })).filter(({ group }) => !group?.hidden);
  const titled = visible.filter(({ group }) => Boolean(group?.title));
  return titled.length === 1 && titled[0].index === visible[0]?.index ? titled[0].index : -1;
};

/**
 * A plain list has no arrow keys, so it only uses roles that work with Tab.
 * A single choice is a button, since `radio` promises arrow keys.
 */
export const toPlainListRole = (a11yMode?: string, role?: string) => {
  if (a11yMode !== 'list') return undefined;
  if (role === 'checkbox') return 'checkbox';
  return role === 'radio' ? 'button' : undefined;
};
