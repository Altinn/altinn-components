var w=Object.defineProperty;var c=(n,i)=>w(n,"name",{value:i,configurable:!0});import{a7 as d}from"./iframe-BzcUUwto.js";import{M as m}from"./SearchField-X_fIncPy.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./MenuListItem-3KQ-KaV-.js";import"./MenuListDivider-sHrTa_WY.js";import"./MenuItem-Cuk7Lsan.js";import"./CheckboxUncheckedIcon-BNT-KSXC.js";import"./RadioUncheckedIcon--pgnvfV7.js";import"./ItemMedia-DA5PUXxx.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./ItemLabel-B5qCtns1.js";import"./Heading-CXyqxiQZ.js";import"./useHighlightedText-DwwRnJS3.js";import"./ItemControls-pIpdIdSL.js";import"./Badge-Di-LCXde.js";import"./Tooltip-BwsxdHcQ.js";import"./ChevronRight-DVYoaSTg.js";import"./FieldBase-CDTU3pkl.js";import"./Typography-BM0wOCHE.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./Input-BHKhPwjq.js";import"./useMenu-BNU9-_2e.js";import"./InformationSquare-BfcgpWfS.js";const{expect:t,userEvent:r,waitFor:u,within:v}=__STORYBOOK_MODULE_TEST__,Y={title:"Menu/Combobox",component:m},b=[{role:"checkbox",name:"owner",value:"skatt",title:"Skatteetaten",checked:!0,onClick:c(()=>{},"onClick")},{role:"checkbox",name:"owner",value:"nav",title:"NAV",checked:!1},{role:"checkbox",name:"owner",value:"dab",title:"Digdir",checked:!1}],l={render:c(()=>d.jsx(m,{id:"owner",open:!0,keyboardEvents:!0,searchable:!0,a11yMode:"combobox",search:{name:"owner",placeholder:"Søk"},items:b}),"render"),play:c(async({canvasElement:n})=>{const i=n.ownerDocument,e=i.querySelector("input"),a=i.querySelector('[role="listbox"]');t(e.getAttribute("role")).toBe("combobox"),t(e).toHaveAccessibleName("Søk"),t(e.getAttribute("aria-controls")).toBe(a.id),t(a.querySelector("input")).toBeNull();const o=[...a.querySelectorAll('[role="option"]')];t(o).toHaveLength(3),t(o.map(x=>x.getAttribute("aria-selected"))).toEqual(["true","false","false"]),e.focus(),await r.keyboard("{ArrowDown}"),await r.keyboard("{ArrowDown}"),await u(()=>t(e.getAttribute("aria-activedescendant")).toBeTruthy());const s=i.getElementById(e.getAttribute("aria-activedescendant"));t(s?.getAttribute("role")).toBe("option"),t(a.contains(s)).toBe(!0),t(s?.textContent).toContain("NAV"),await r.keyboard("{Enter}"),await u(()=>t(s?.textContent).toContain("NAV"))},"play")},p={parameters:{screenshot:{skip:!0}},render:c(()=>d.jsx(m,{id:"owner-hits",open:!0,keyboardEvents:!0,searchable:!0,a11yMode:"combobox",search:{name:"owner",placeholder:"Søk"},items:b}),"render"),play:c(async({canvasElement:n})=>{const e=n.ownerDocument.querySelector("input"),a=n.querySelectorAll('output, [role="status"]');t(a).toHaveLength(1);const o=a[0];t(o).toBeEmptyDOMElement(),t(o).toHaveAttribute("role","status"),t(o).toHaveAttribute("aria-live","polite"),await r.type(e,"na"),t(o).toBeEmptyDOMElement(),await u(()=>t(v(n).getByRole("status")).toHaveTextContent(/^1 treff\s?$/),{timeout:2500});const s=o.textContent;await r.type(e,"v"),await u(()=>t(o.textContent).not.toBe(s),{timeout:2500}),t(o).toHaveTextContent("1 treff"),await r.type(e,"zzz"),await u(()=>t(o).toHaveTextContent("Ingen treff"),{timeout:2500}),t(e).not.toHaveAttribute("aria-activedescendant"),await r.clear(e),await u(()=>t(o).toBeEmptyDOMElement())},"play")},G=["StructureAndNavigation","AnnouncesHits"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Menu id="owner" open keyboardEvents searchable a11yMode="combobox" search={{
    name: 'owner',
    placeholder: 'Søk'
  }}
  // biome-ignore lint/suspicious/noExplicitAny: test fixture
  items={items as any} />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const input = doc.querySelector('input') as HTMLInputElement;
    const listbox = doc.querySelector('[role="listbox"]') as HTMLElement;

    // Valid combobox-with-listbox: combobox role on the input, controlling the listbox.
    expect(input.getAttribute('role')).toBe('combobox');
    expect(input).toHaveAccessibleName('Søk');
    expect(input.getAttribute('aria-controls')).toBe(listbox.id);
    // The search input is NOT inside the listbox.
    expect(listbox.querySelector('input')).toBeNull();
    // Options are role="option" with aria-selected reflecting the checked state.
    const options = [...listbox.querySelectorAll('[role="option"]')];
    expect(options).toHaveLength(3);
    expect(options.map(o => o.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);

    // ArrowDown moves the active descendant through the options (does not leave the list).
    input.focus();
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(input.getAttribute('aria-activedescendant')).toBeTruthy());
    const active = doc.getElementById(input.getAttribute('aria-activedescendant')!);
    expect(active?.getAttribute('role')).toBe('option');
    expect(listbox.contains(active)).toBe(true);
    expect(active?.textContent).toContain('NAV');

    // Enter selects the active option (useMenu dispatches a click on it).
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(active?.textContent).toContain('NAV'));
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Menu id="owner-hits" open keyboardEvents searchable a11yMode="combobox" search={{
    name: 'owner',
    placeholder: 'Søk'
  }}
  // biome-ignore lint/suspicious/noExplicitAny: test fixture
  items={items as any} />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const input = doc.querySelector('input') as HTMLInputElement;
    const statuses = canvasElement.querySelectorAll('output, [role="status"]');
    expect(statuses).toHaveLength(1);
    const status = statuses[0] as HTMLElement;
    expect(status).toBeEmptyDOMElement();
    expect(status).toHaveAttribute('role', 'status');
    expect(status).toHaveAttribute('aria-live', 'polite');
    await userEvent.type(input, 'na');
    expect(status).toBeEmptyDOMElement();
    await waitFor(() => expect(within(canvasElement).getByRole('status')).toHaveTextContent(/^1 treff\\s?$/), {
      timeout: 2500
    });
    const before = status.textContent;
    await userEvent.type(input, 'v');
    await waitFor(() => expect(status.textContent).not.toBe(before), {
      timeout: 2500
    });
    expect(status).toHaveTextContent('1 treff');
    await userEvent.type(input, 'zzz');
    await waitFor(() => expect(status).toHaveTextContent('Ingen treff'), {
      timeout: 2500
    });
    expect(input).not.toHaveAttribute('aria-activedescendant');
    await userEvent.clear(input);
    await waitFor(() => expect(status).toBeEmptyDOMElement());
  }
}`,...p.parameters?.docs?.source},description:{story:"The number of hits is announced politely when typing pauses, from a status that is in the page from the start.",...p.parameters?.docs?.description}}};export{p as AnnouncesHits,l as StructureAndNavigation,G as __namedExportsOrder,Y as default};
