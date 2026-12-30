import { spyOn } from 'storybook/test';

/**
 * For `beforeEach`. Acts like a browser without native popovers, where the polyfill in Snackbar has added the methods:
 * `showPopover` exists, but opens nothing in the top layer, and CSS doesn't know `:popover-open`.
 */
export const mockPolyfilledPopover = () => {
  const supports = CSS.supports.bind(CSS);
  const spies = [
    spyOn(CSS, 'supports').mockImplementation((property: string, value?: string) => {
      if (property.includes(':popover-open')) return false;
      return value === undefined ? supports(property) : supports(property, value);
    }),
    spyOn(HTMLElement.prototype, 'showPopover').mockImplementation(() => {}),
    spyOn(HTMLElement.prototype, 'hidePopover').mockImplementation(() => {}),
  ];
  return () => {
    for (const spy of spies) spy.mockRestore();
  };
};
