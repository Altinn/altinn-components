import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{on as t}from"./iframe-DOKdghws.js";import{i as n,r}from"./SearchField-D0yVIKL3.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i=t(),{expect:a,userEvent:o,waitFor:s,within:c}=__STORYBOOK_MODULE_TEST__,l={title:`Menu/Combobox`,component:r},u=[{role:`checkbox`,name:`owner`,value:`skatt`,title:`Skatteetaten`,checked:!0,onClick:()=>{}},{role:`checkbox`,name:`owner`,value:`nav`,title:`NAV`,checked:!1},{role:`checkbox`,name:`owner`,value:`dab`,title:`Digdir`,checked:!1}],d={render:()=>(0,i.jsx)(r,{id:`owner`,open:!0,keyboardEvents:!0,searchable:!0,a11yMode:`combobox`,search:{name:`owner`,placeholder:`Søk`},items:u}),play:async({canvasElement:e})=>{let t=e.ownerDocument,n=t.querySelector(`input`),r=t.querySelector(`[role="listbox"]`);a(n.getAttribute(`role`)).toBe(`combobox`),a(n).toHaveAccessibleName(`Søk`),a(n.getAttribute(`aria-controls`)).toBe(r.id),a(r.querySelector(`input`)).toBeNull();let i=[...r.querySelectorAll(`[role="option"]`)];a(i).toHaveLength(3),a(i.map(e=>e.getAttribute(`aria-selected`))).toEqual([`true`,`false`,`false`]),n.focus(),await o.keyboard(`{ArrowDown}`),await o.keyboard(`{ArrowDown}`),await s(()=>a(n.getAttribute(`aria-activedescendant`)).toBeTruthy());let c=t.getElementById(n.getAttribute(`aria-activedescendant`));a(c?.getAttribute(`role`)).toBe(`option`),a(r.contains(c)).toBe(!0),a(c?.textContent).toContain(`NAV`),await o.keyboard(`{Enter}`),await s(()=>a(c?.textContent).toContain(`NAV`))}},f={parameters:{screenshot:{skip:!0}},render:()=>(0,i.jsx)(r,{id:`owner-hits`,open:!0,keyboardEvents:!0,searchable:!0,a11yMode:`combobox`,search:{name:`owner`,placeholder:`Søk`},items:u}),play:async({canvasElement:e})=>{let t=e.ownerDocument.querySelector(`input`),n=e.querySelectorAll(`output, [role="status"]`);a(n).toHaveLength(1);let r=n[0];a(r).toBeEmptyDOMElement(),a(r).toHaveAttribute(`role`,`status`),a(r).toHaveAttribute(`aria-live`,`polite`),await o.type(t,`na`),a(r).toBeEmptyDOMElement(),await s(()=>a(c(e).getByRole(`status`)).toHaveTextContent(/^1 treff\s?$/),{timeout:2500});let i=r.textContent;await o.type(t,`v`),await s(()=>a(r.textContent).not.toBe(i),{timeout:2500}),a(r).toHaveTextContent(`1 treff`),await o.type(t,`zzz`),await s(()=>a(r).toHaveTextContent(`Ingen treff`),{timeout:2500}),a(t).not.toHaveAttribute(`aria-activedescendant`),await o.clear(t),await s(()=>a(r).toBeEmptyDOMElement())}},p=[`StructureAndNavigation`,`AnnouncesHits`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source},description:{story:`The number of hits is announced politely when typing pauses, from a status that is in the page from the start.`,...f.parameters?.docs?.description}}}})))()}m();export{f as AnnouncesHits,d as StructureAndNavigation,p as __namedExportsOrder,l as default};