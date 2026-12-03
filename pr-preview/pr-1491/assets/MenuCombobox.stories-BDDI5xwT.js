var w=Object.defineProperty;var c=(n,i)=>w(n,"name",{value:i,configurable:!0});import{a7 as d}from"./iframe-Djj7nMx7.js";import{M as m}from"./SearchField-y34helrw.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-bpT7swm4.js";import"./MenuListItem-C3NjqRYA.js";import"./MenuListDivider-ByMudUDz.js";import"./MenuItem-D0NJuERd.js";import"./CheckboxUncheckedIcon-QU-pW8bZ.js";import"./RadioUncheckedIcon-B-jBTO-Q.js";import"./ItemMedia-CjlqZw8f.js";import"./Avatar-CHE3z6tU.js";import"./AvatarGroup-Kr_9EF3d.js";import"./ItemLabel-BQ5U9KFr.js";import"./Heading-BqR6wBtk.js";import"./useHighlightedText-C5bx2wc4.js";import"./ItemControls-BBwmii7W.js";import"./Badge-F8vg1oHu.js";import"./Tooltip-BrOTrN7O.js";import"./ChevronRight-cpcT8Hoz.js";import"./FieldBase-uHUJds5A.js";import"./Typography-bbezlo5e.js";import"./Field-CP0FcgzQ.js";import"./Label-C5BDyr1L.js";import"./Input-C_cWayf2.js";import"./useMenu-NpRCfHXE.js";import"./InformationSquare-Cp7IwSG-.js";const{expect:t,userEvent:r,waitFor:u,within:v}=__STORYBOOK_MODULE_TEST__,Y={title:"Menu/Combobox",component:m},b=[{role:"checkbox",name:"owner",value:"skatt",title:"Skatteetaten",checked:!0,onClick:c(()=>{},"onClick")},{role:"checkbox",name:"owner",value:"nav",title:"NAV",checked:!1},{role:"checkbox",name:"owner",value:"dab",title:"Digdir",checked:!1}],l={render:c(()=>d.jsx(m,{id:"owner",open:!0,keyboardEvents:!0,searchable:!0,a11yMode:"combobox",search:{name:"owner",placeholder:"Søk"},items:b}),"render"),play:c(async({canvasElement:n})=>{const i=n.ownerDocument,e=i.querySelector("input"),a=i.querySelector('[role="listbox"]');t(e.getAttribute("role")).toBe("combobox"),t(e).toHaveAccessibleName("Søk"),t(e.getAttribute("aria-controls")).toBe(a.id),t(a.querySelector("input")).toBeNull();const o=[...a.querySelectorAll('[role="option"]')];t(o).toHaveLength(3),t(o.map(x=>x.getAttribute("aria-selected"))).toEqual(["true","false","false"]),e.focus(),await r.keyboard("{ArrowDown}"),await r.keyboard("{ArrowDown}"),await u(()=>t(e.getAttribute("aria-activedescendant")).toBeTruthy());const s=i.getElementById(e.getAttribute("aria-activedescendant"));t(s?.getAttribute("role")).toBe("option"),t(a.contains(s)).toBe(!0),t(s?.textContent).toContain("NAV"),await r.keyboard("{Enter}"),await u(()=>t(s?.textContent).toContain("NAV"))},"play")},p={parameters:{screenshot:{skip:!0}},render:c(()=>d.jsx(m,{id:"owner-hits",open:!0,keyboardEvents:!0,searchable:!0,a11yMode:"combobox",search:{name:"owner",placeholder:"Søk"},items:b}),"render"),play:c(async({canvasElement:n})=>{const e=n.ownerDocument.querySelector("input"),a=n.querySelectorAll('output, [role="status"]');t(a).toHaveLength(1);const o=a[0];t(o).toBeEmptyDOMElement(),t(o).toHaveAttribute("role","status"),t(o).toHaveAttribute("aria-live","polite"),await r.type(e,"na"),t(o).toBeEmptyDOMElement(),await u(()=>t(v(n).getByRole("status")).toHaveTextContent(/^1 treff\s?$/),{timeout:2500});const s=o.textContent;await r.type(e,"v"),await u(()=>t(o.textContent).not.toBe(s),{timeout:2500}),t(o).toHaveTextContent("1 treff"),await r.type(e,"zzz"),await u(()=>t(o).toHaveTextContent("Ingen treff"),{timeout:2500}),t(e).not.toHaveAttribute("aria-activedescendant"),await r.clear(e),await u(()=>t(o).toBeEmptyDOMElement())},"play")},G=["StructureAndNavigation","AnnouncesHits"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
