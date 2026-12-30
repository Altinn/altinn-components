import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,on as n}from"./iframe-DOKdghws.js";import{i as r,n as i,r as a,t as o}from"./Toolbar-BkKOjE8C.js";import{n as s,t as c}from"./ToolbarMenu-CITyBauq.js";import{n as l,r as u}from"./example.data-CpIHhBSn.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{d=t(),i(),r(),s(),u(),f=n(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Toolbar/ToolbarFilter (a11y)`,component:a},v=[{name:`partyScope`,label:`Velg aktør`,title:`Velg aktør`,items:[{role:`radio`,name:`partyScope`,value:`ALL_PARTIES`,title:`Alle aktører`},{role:`radio`,name:`partyScope`,value:`PERSONS`,title:`Personer`}]},{name:`status`,label:`Status`,title:`Status`,items:[{role:`checkbox`,name:`status`,value:`unread`,title:`Ulest`},{role:`checkbox`,name:`status`,value:`requires-action`,title:`Krever handling`}]}],y=e=>{let t=e.ownerDocument.activeElement;return t&&e.contains(t)?t:null},b=e=>e.contains(e.ownerDocument.activeElement),x={render:()=>(0,f.jsx)(o,{children:(0,f.jsx)(a,{filters:v})}),play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument,r=await t.findByRole(`button`,{name:/Velg aktør/i});p(r).toHaveAttribute(`aria-haspopup`,`listbox`),p(r).toHaveAttribute(`aria-expanded`,`false`),p(r).not.toHaveAttribute(`aria-controls`),await m.click(r),await h(()=>p(r).toHaveAttribute(`aria-expanded`,`true`));let i=r.getAttribute(`aria-controls`);p(i).toBe(`toolbar-filter-menu-partyScope-listbox`);let a=n.getElementById(i);p(a.getAttribute(`role`)).toBe(`listbox`),p(a).toHaveAccessibleName(`Velg aktør`),p(a).not.toHaveAttribute(`aria-multiselectable`),p(g(a).getAllByRole(`option`)).toHaveLength(2),p(n.querySelectorAll(`[role="menu"], [role="menuitemradio"], [role="menuitemcheckbox"]`)).toHaveLength(0),p(a.closest(`[role="dialog"]`)).toBeNull();let o=await t.findByRole(`button`,{name:/^Status/i});await m.click(o),await h(()=>p(o).toHaveAttribute(`aria-controls`,`toolbar-filter-menu-status-listbox`)),p(o.getAttribute(`aria-controls`)).not.toBe(i),p(n.getElementById(`toolbar-filter-menu-status-listbox`)).toHaveAttribute(`aria-multiselectable`,`true`)}},S={parameters:{screenshot:{skip:!0}},render:()=>{let[e,t]=(0,d.useState)({});return(0,f.jsx)(o,{children:(0,f.jsx)(a,{filters:v,filterState:e,onFilterStateChange:t})})},play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument,r=await t.findByRole(`button`,{name:/^Status/i});await m.click(r);let i=await h(()=>n.getElementById(`toolbar-filter-menu-status-listbox`));await h(()=>p(b(i)).toBe(!0)),await h(()=>p(y(i)).toHaveTextContent(`Ulest`)),p(y(i)).toHaveAttribute(`role`,`option`),await m.keyboard(`{ArrowDown}`),await h(()=>p(y(i)).toHaveTextContent(`Krever handling`)),await m.keyboard(`{Home}`),await h(()=>p(y(i)).toHaveTextContent(`Ulest`)),await m.keyboard(`{End}`),await h(()=>p(y(i)).toHaveTextContent(`Krever handling`)),await m.keyboard(`u`),await h(()=>p(y(i)).toHaveTextContent(`Ulest`)),await m.keyboard(` `),await h(()=>p(g(i).getByRole(`option`,{name:`Ulest`})).toHaveAttribute(`aria-selected`,`true`)),p(r).toHaveAttribute(`aria-expanded`,`true`);let a=g(i).getByRole(`option`,{name:`Krever handling`});await m.click(a),await h(()=>p(a).toHaveAttribute(`aria-selected`,`true`)),await m.keyboard(`{Enter}`),await h(()=>p(a).toHaveAttribute(`aria-selected`,`false`)),i.focus(),await m.tab(),await h(()=>p(r).toHaveAttribute(`aria-expanded`,`false`)),await h(()=>p(r).toHaveFocus());let o=await t.findByRole(`button`,{name:/Velg aktør/i});await m.click(o);let s=await h(()=>n.getElementById(`toolbar-filter-menu-partyScope-listbox`));await h(()=>p(b(s)).toBe(!0)),await m.keyboard(`{ArrowDown}`),await h(()=>p(y(s)).toHaveTextContent(`Personer`)),await m.keyboard(`{Enter}`),await h(()=>p(o).toHaveAttribute(`aria-expanded`,`false`)),await h(()=>p(o).toHaveFocus())}},C={parameters:{screenshot:{skip:!0}},render:()=>(0,f.jsx)(o,{children:(0,f.jsx)(c,{id:`long`,label:`Velg`,title:`Velg nummer`,items:Array.from({length:40},(e,t)=>({id:`n-${t}`,title:`Nummer ${t+1}`}))})}),play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument,r=await t.findByRole(`button`,{name:`Velg nummer: Velg`});await m.click(r);let i=g(n.body).getByRole(`listbox`,{name:`Velg nummer`}),a=n.getElementById(`long-panel`);await h(()=>p(b(i)).toBe(!0)),p(a.scrollHeight).toBeGreaterThan(a.clientHeight);let o=async e=>h(()=>{let t=y(i);p(t).toHaveTextContent(e);let n=t.getBoundingClientRect(),r=a.getBoundingClientRect();p(n.top).toBeGreaterThanOrEqual(r.top-1),p(n.bottom).toBeLessThanOrEqual(r.bottom+1)});await m.keyboard(`{End}`),await o(`Nummer 40`),p(a.scrollTop).toBeGreaterThan(0),await m.keyboard(`{Home}`),await o(`Nummer 1`);for(let e=0;e<25;e++)await m.keyboard(`{ArrowDown}`);await o(`Nummer 26`),await m.keyboard(`{Escape}`),await h(()=>p(r).toHaveAttribute(`aria-expanded`,`false`)),p(i).not.toBeInTheDocument(),await m.click(r);let s=g(n.body).getByRole(`listbox`,{name:`Velg nummer`});await h(()=>p(b(s)).toBe(!0)),p(a.scrollTop).toBe(0),await h(()=>p(y(s)).toHaveTextContent(`Nummer 1`))}},w={parameters:{screenshot:{skip:!0}},render:()=>(0,f.jsx)(o,{children:(0,f.jsx)(c,{id:`party-picker`,label:`Firma AS`,title:`Endre aktør`,searchable:!0,items:[{id:`firma`,title:`Firma AS`},{id:`annet`,title:`Annet AS`}]})}),play:async({canvasElement:e})=>{let t=e.ownerDocument,n=await g(e).findByRole(`button`,{name:`Endre aktør: Firma AS`});p(t.querySelector(`[role="combobox"][aria-expanded="true"]`)).toBeNull(),p(t.getElementById(`party-picker-listbox`)).toBeNull(),await m.click(n);let r=await g(t.body).findByRole(`combobox`);p(r).toHaveAttribute(`aria-expanded`,`true`);let i=t.getElementById(r.getAttribute(`aria-controls`)??``);p(i).toHaveAttribute(`role`,`listbox`),await h(()=>p(r).toHaveFocus()),await m.keyboard(`{Escape}`),await h(()=>p(n).toHaveFocus()),p(t.querySelector(`[role="combobox"][aria-expanded="true"]`)).toBeNull()}},T={parameters:{screenshot:{skip:!0}},render:()=>(0,f.jsxs)(o,{children:[(0,f.jsx)(c,{id:`enabled-picker`,label:`Firma AS`,title:`Endre aktør`,items:[{id:`firma`,title:`Firma AS`}]}),(0,f.jsx)(c,{id:`disabled-picker`,label:`Firma AS`,title:`Endre aktør`,disabled:!0,items:[{id:`firma`,title:`Firma AS`}]})]}),play:async({canvasElement:e})=>{let t=g(e).getAllByRole(`button`,{name:`Endre aktør: Firma AS`});p(t).toHaveLength(2),p(t[0]).toBeEnabled(),p(t[1]).toBeDisabled()}},E={parameters:{screenshot:{skip:!0}},render:()=>(0,f.jsx)(o,{children:(0,f.jsx)(a,{filters:[{name:`owner`,label:`Tjenesteeier`,title:`Velg tjenesteeier`,searchable:!0,search:{name:`owner-search`,placeholder:`Søk`},items:[{role:`checkbox`,name:`owner`,value:`skatt`,title:`Skatteetaten`},{role:`checkbox`,name:`owner`,value:`nav`,title:`NAV`}]}]})}),play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument,r=await t.findByRole(`button`,{name:/Tjenesteeier/i});p(r).toHaveAttribute(`aria-haspopup`,`dialog`),await m.click(r);let i=await g(n.body).findByRole(`dialog`,{name:`Velg tjenesteeier`});p(r).toHaveAttribute(`aria-controls`,i.id),p(i).not.toHaveAttribute(`aria-modal`);let a=g(i).getByRole(`combobox`,{name:`Søk`}),o=g(i).getByRole(`listbox`);await h(()=>p(a).toHaveFocus()),p(a).toHaveAttribute(`aria-controls`,o.id),p(o.id).toBe(`toolbar-filter-menu-owner-listbox`),p(n.querySelectorAll(`[role="menu"]`)).toHaveLength(0),await m.keyboard(`{ArrowDown}`),await h(()=>p(a.getAttribute(`aria-activedescendant`)).toBeTruthy()),await m.keyboard(`n a`),p(a).toHaveValue(`n a`),await m.clear(a),a.focus(),await m.tab(),await h(()=>p(r).toHaveAttribute(`aria-expanded`,`false`)),await h(()=>p(r).toHaveFocus())}},D={globals:{viewport:{value:`mobile1`}},parameters:{screenshot:{skip:!0}},render:S.render,play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument;p(window.innerWidth).toBeLessThan(1024);let r=await t.findByRole(`button`,{name:/^Status/i});p(r).toHaveAttribute(`aria-haspopup`,`dialog`),await m.click(r);let i=await g(n.body).findByRole(`dialog`,{name:`Status`});p(i.tagName).toBe(`DIALOG`),p(i.matches(`:modal`)).toBe(!0),p(r).toHaveAttribute(`aria-controls`,i.id),await h(()=>p(i).toHaveFocus()),r.focus(),p(r).not.toHaveFocus(),p(b(i)).toBe(!0),p(i.querySelector(`[role="listbox"], [role="option"], [role="menu"]`)).toBeNull();let[a,o]=g(i).getAllByRole(`checkbox`);await m.keyboard(`{ArrowDown}`),p(i.querySelector(`[data-active="true"]`)).toBeNull(),g(i).getByRole(`button`,{name:/Lukk|Close/}).focus(),await m.tab(),p(a).toHaveFocus(),await m.tab(),p(o).toHaveFocus(),await m.keyboard(`{Enter}`),await h(()=>p(o).toBeChecked()),await m.keyboard(` `),await h(()=>p(o).not.toBeChecked()),p(i.querySelector(`[data-active="true"]`)).toBeNull(),p(r).toHaveAttribute(`aria-expanded`,`true`),await m.click(g(i).getByRole(`button`,{name:/Lukk|Close/})),await h(()=>p(r).toHaveAttribute(`aria-expanded`,`false`)),p(i.matches(`:modal`)).toBe(!1),await h(()=>p(r).toHaveFocus())}},O={globals:{viewport:{value:`mobile1`}},parameters:{screenshot:{skip:!0}},render:()=>(0,f.jsx)(o,{children:(0,f.jsx)(a,{filters:[v[0],{...v[1],searchable:!0,search:{name:`search`}},{...v[1],name:`other`,label:`Annet`,title:`Annet`,removable:!0}],filterState:{partyScope:[`ALL_PARTIES`]}})}),play:async({canvasElement:e})=>{let t=g(e),n=g(e.ownerDocument.body),r=e=>m.click(g(e).getByRole(`button`,{name:/Lukk|Close/}));await m.click(await t.findByRole(`button`,{name:/^Velg aktør/}));let i=await n.findByRole(`dialog`,{name:`Velg aktør`});p(g(i).queryByRole(`radio`)).toBeNull(),p(g(i).getByRole(`button`,{name:`Alle aktører`})).toHaveAttribute(`aria-current`,`true`),p(g(i).getByRole(`button`,{name:`Personer`})).not.toHaveAttribute(`aria-current`),await r(i),await m.click(t.getByRole(`button`,{name:/Legg til/i}));let a=await n.findByRole(`dialog`,{name:/Legg til/i});p(a.querySelector(`[role="menu"], [role="menuitem"], [data-active="true"]`)).toBeNull(),p(g(a).getByRole(`button`,{name:`Annet`})).toHaveAttribute(`tabindex`,`0`),await r(a),await m.click(t.getByRole(`button`,{name:/^Status/}));let o=await n.findByRole(`dialog`,{name:`Status`}),s=g(o).getByRole(`combobox`);await h(()=>p(s).toHaveFocus()),p(o.querySelector(`[data-active="true"]`)).toBeNull(),await m.keyboard(`{ArrowDown}`);let[c]=g(o).getAllByRole(`option`);await h(()=>p(s).toHaveAttribute(`aria-activedescendant`,c.id))}},k={render:()=>(0,f.jsx)(o,{children:(0,f.jsx)(a,{filters:l.map(e=>({...e,removable:!0})),filterState:{status:[`requires-action`]}})}),play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument;await m.click(await t.findByRole(`button`,{name:/Legg til/i})),await h(()=>p(n.querySelector(`#tool-filter-add [role="menuitem"]`)).toBeTruthy());let r=[...n.querySelectorAll(`#tool-filter-add [role="menuitem"]`)];p(r.length).toBeGreaterThan(0);for(let e of r)p(n.querySelectorAll(`[id="${CSS.escape(e.id)}"]`).length).toBe(1)}},A={parameters:{screenshot:{skip:!0}},render:()=>{let[e,t]=(0,d.useState)({status:[`unread`]});return(0,f.jsx)(o,{children:(0,f.jsx)(a,{filters:v.map(e=>({...e,removable:!0})),filterState:e,onFilterStateChange:n=>t(e.status?.length&&!n.status?.length?{}:n)})})},play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument,r=async()=>{await m.click(await t.findByRole(`button`,{name:/^Status/}));let e=await h(()=>n.getElementById(`toolbar-filter-menu-status-listbox`));return await h(()=>p(y(e)).toBeTruthy()),e},i=async()=>{let e=await h(()=>n.getElementById(`tool-filter-add-trigger`));await h(()=>p(e).toHaveFocus()),p(e).toHaveAccessibleName(/^Filter fjernet: Status/),p(t.queryByRole(`button`,{name:/^Status/})).toBeNull()},a=await r(),o=g(a).getByRole(`option`,{name:`Ulest`});await m.keyboard(`{Enter}`),await h(()=>p(o).toHaveAttribute(`aria-selected`,`false`)),p(o).toHaveFocus(),await m.keyboard(`{Enter}`),await h(()=>p(o).toHaveAttribute(`aria-selected`,`true`)),await m.keyboard(`{Enter}`),await h(()=>p(o).toHaveAttribute(`aria-selected`,`false`)),await m.keyboard(`{Escape}`),await i(),await m.click(n.getElementById(`tool-filter-add-trigger`)),await m.click(await t.findByRole(`menuitem`,{name:`Status`}));let s=await t.findByRole(`button`,{name:/^Status/});await h(()=>p(s).toHaveAttribute(`aria-expanded`,`true`)),await m.click(s),await i()}},j={parameters:{screenshot:{skip:!0}},render:()=>{let[e,t]=(0,d.useState)({partyScope:[`PERSONS`],status:[`unread`]});return(0,f.jsx)(o,{children:(0,f.jsx)(a,{filters:v.map(e=>({...e,removable:!0})),filterState:e,onFilterStateChange:t})})},play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument;p(await t.findByRole(`button`,{name:`Fjern filter: Status`})).toBeInTheDocument(),await m.click(t.getByRole(`button`,{name:`Fjern filter: Velg aktør`}));let r=await t.findByRole(`button`,{name:/^Filter fjernet: Velg aktør\. Status/});await h(()=>p(r).toHaveFocus()),await m.tab(),p(r).toHaveAccessibleName(/^Status/),await m.click(t.getByRole(`button`,{name:`Nullstill`}));let i=await h(()=>n.getElementById(`tool-filter-add-trigger`));await h(()=>p(i).toHaveFocus()),p(i).toHaveAccessibleName(/^Alle filtre er fjernet\. Legg til filter/)}},M=[`TriggerButtonAria`,`ListboxKeyboard`,`LongListFollowsTheKeys`,`SearchableMenuIsOnlyExpandedWhenOpen`,`DisabledMenuKeepsItsPurpose`,`SearchableFilterIsDialog`,`FullscreenIsModalDialog`,`PlainListsAndSearchOnMobile`,`AddMenuItemIdsAreUnique`,`EmptyFilterStaysWhileOpen`,`RemovingFiltersMovesFocusAndSaysSo`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Toolbar>
      <ToolbarFilter filters={filters} />
    </Toolbar>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const partyBtn = await canvas.findByRole('button', {
      name: /Velg aktør/i
    });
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
    const statusBtn = await canvas.findByRole('button', {
      name: /^Status/i
    });
    await userEvent.click(statusBtn);
    await waitFor(() => expect(statusBtn).toHaveAttribute('aria-controls', 'toolbar-filter-menu-status-listbox'));
    expect(statusBtn.getAttribute('aria-controls')).not.toBe(controls);
    expect(doc.getElementById('toolbar-filter-menu-status-listbox')).toHaveAttribute('aria-multiselectable', 'true');
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => {
    const [filterState, setFilterState] = useState<FilterState>({});
    return <Toolbar>
        <ToolbarFilter filters={filters} filterState={filterState} onFilterStateChange={setFilterState} />
      </Toolbar>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const statusBtn = await canvas.findByRole('button', {
      name: /^Status/i
    });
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
    await waitFor(() => expect(within(listbox).getByRole('option', {
      name: 'Ulest'
    })).toHaveAttribute('aria-selected', 'true'));
    expect(statusBtn).toHaveAttribute('aria-expanded', 'true');
    const requiresAction = within(listbox).getByRole('option', {
      name: 'Krever handling'
    });
    await userEvent.click(requiresAction);
    await waitFor(() => expect(requiresAction).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(requiresAction).toHaveAttribute('aria-selected', 'false'));
    listbox.focus();
    await userEvent.tab();
    await waitFor(() => expect(statusBtn).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(statusBtn).toHaveFocus());
    const partyBtn = await canvas.findByRole('button', {
      name: /Velg aktør/i
    });
    await userEvent.click(partyBtn);
    const partyList = await waitFor(() => doc.getElementById('toolbar-filter-menu-partyScope-listbox') as HTMLElement);
    await waitFor(() => expect(hasFocusInside(partyList)).toBe(true));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeOption(partyList)).toHaveTextContent('Personer'));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(partyBtn).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(partyBtn).toHaveFocus());
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Toolbar>
      <ToolbarMenu id="long" label="Velg" title="Velg nummer" items={Array.from({
      length: 40
    }, (_, i) => ({
      id: \`n-\${i}\`,
      title: \`Nummer \${i + 1}\`
    }))} />
    </Toolbar>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const button = await canvas.findByRole('button', {
      name: 'Velg nummer: Velg'
    });
    await userEvent.click(button);
    const listbox = within(doc.body).getByRole('listbox', {
      name: 'Velg nummer'
    });
    const panel = doc.getElementById('long-panel') as HTMLElement;
    await waitFor(() => expect(hasFocusInside(listbox)).toBe(true));
    expect(panel.scrollHeight).toBeGreaterThan(panel.clientHeight);
    const expectActiveInView = async (name: string) => waitFor(() => {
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
    const reopened = within(doc.body).getByRole('listbox', {
      name: 'Velg nummer'
    });
    await waitFor(() => expect(hasFocusInside(reopened)).toBe(true));
    expect(panel.scrollTop).toBe(0);
    await waitFor(() => expect(activeOption(reopened)).toHaveTextContent('Nummer 1'));
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Toolbar>
      <ToolbarMenu id="party-picker" label="Firma AS" title="Endre aktør" searchable items={[{
      id: 'firma',
      title: 'Firma AS'
    }, {
      id: 'annet',
      title: 'Annet AS'
    }]} />
    </Toolbar>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const button = await within(canvasElement).findByRole('button', {
      name: 'Endre aktør: Firma AS'
    });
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
  }
}`,...w.parameters?.docs?.source},description:{story:`A closed searchable picker renders no search field and no list, so nothing says it is expanded.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Toolbar>
      <ToolbarMenu id="enabled-picker" label="Firma AS" title="Endre aktør" items={[{
      id: 'firma',
      title: 'Firma AS'
    }]} />
      <ToolbarMenu id="disabled-picker" label="Firma AS" title="Endre aktør" disabled items={[{
      id: 'firma',
      title: 'Firma AS'
    }]} />
    </Toolbar>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const buttons = within(canvasElement).getAllByRole('button', {
      name: 'Endre aktør: Firma AS'
    });
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toBeEnabled();
    expect(buttons[1]).toBeDisabled();
  }
}`,...T.parameters?.docs?.source},description:{story:`A disabled picker has the same name as an enabled one.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Toolbar>
      <ToolbarFilter filters={[{
      name: 'owner',
      label: 'Tjenesteeier',
      title: 'Velg tjenesteeier',
      searchable: true,
      search: {
        name: 'owner-search',
        placeholder: 'Søk'
      },
      items: [{
        role: 'checkbox',
        name: 'owner',
        value: 'skatt',
        title: 'Skatteetaten'
      }, {
        role: 'checkbox',
        name: 'owner',
        value: 'nav',
        title: 'NAV'
      }]
    }]} />
    </Toolbar>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const button = await canvas.findByRole('button', {
      name: /Tjenesteeier/i
    });
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button);
    const dialog = await within(doc.body).findByRole('dialog', {
      name: 'Velg tjenesteeier'
    });
    expect(button).toHaveAttribute('aria-controls', dialog.id);
    expect(dialog).not.toHaveAttribute('aria-modal');
    const input = within(dialog).getByRole('combobox', {
      name: 'Søk'
    });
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
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  // storycap captures after the viewport has been reset, so a baseline here would show the desktop rendering.
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: ListboxKeyboard.render,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    expect(window.innerWidth).toBeLessThan(1024);
    const statusBtn = await canvas.findByRole('button', {
      name: /^Status/i
    });
    expect(statusBtn).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(statusBtn);
    const dialog = await within(doc.body).findByRole('dialog', {
      name: 'Status'
    });
    expect(dialog.tagName).toBe('DIALOG');
    expect(dialog.matches(':modal')).toBe(true);
    expect(statusBtn).toHaveAttribute('aria-controls', dialog.id);
    await waitFor(() => expect(dialog).toHaveFocus());
    statusBtn.focus();
    expect(statusBtn).not.toHaveFocus();
    expect(hasFocusInside(dialog)).toBe(true);

    // A plain list with checkboxes: no roles that promise arrow keys, nothing is marked, and Tab reaches the options.
    expect(dialog.querySelector('[role="listbox"], [role="option"], [role="menu"]')).toBeNull();
    const [unread, requiresAction] = within(dialog).getAllByRole('checkbox');
    await userEvent.keyboard('{ArrowDown}');
    expect(dialog.querySelector('[data-active="true"]')).toBeNull();
    within(dialog).getByRole('button', {
      name: /Lukk|Close/
    }).focus();
    await userEvent.tab();
    expect(unread).toHaveFocus();
    await userEvent.tab();
    expect(requiresAction).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(requiresAction).toBeChecked());
    await userEvent.keyboard(' ');
    await waitFor(() => expect(requiresAction).not.toBeChecked());
    expect(dialog.querySelector('[data-active="true"]')).toBeNull();

    // The browser keeps Tab inside a modal dialog, but a synthetic Tab does not, so it is not checked.
    expect(statusBtn).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(within(dialog).getByRole('button', {
      name: /Lukk|Close/
    }));
    await waitFor(() => expect(statusBtn).toHaveAttribute('aria-expanded', 'false'));
    expect(dialog.matches(':modal')).toBe(false);
    await waitFor(() => expect(statusBtn).toHaveFocus());
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Toolbar>
      <ToolbarFilter filters={[filters[0], {
      ...filters[1],
      searchable: true,
      search: {
        name: 'search'
      }
    }, {
      ...filters[1],
      name: 'other',
      label: 'Annet',
      title: 'Annet',
      removable: true
    }]} filterState={{
      partyScope: ['ALL_PARTIES']
    }} />
    </Toolbar>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const close = (dialog: HTMLElement) => userEvent.click(within(dialog).getByRole('button', {
      name: /Lukk|Close/
    }));
    await userEvent.click(await canvas.findByRole('button', {
      name: /^Velg aktør/
    }));
    const choices = await body.findByRole('dialog', {
      name: 'Velg aktør'
    });
    expect(within(choices).queryByRole('radio')).toBeNull();
    expect(within(choices).getByRole('button', {
      name: 'Alle aktører'
    })).toHaveAttribute('aria-current', 'true');
    expect(within(choices).getByRole('button', {
      name: 'Personer'
    })).not.toHaveAttribute('aria-current');
    await close(choices);
    await userEvent.click(canvas.getByRole('button', {
      name: /Legg til/i
    }));
    const add = await body.findByRole('dialog', {
      name: /Legg til/i
    });
    expect(add.querySelector('[role="menu"], [role="menuitem"], [data-active="true"]')).toBeNull();
    expect(within(add).getByRole('button', {
      name: 'Annet'
    })).toHaveAttribute('tabindex', '0');
    await close(add);
    await userEvent.click(canvas.getByRole('button', {
      name: /^Status/
    }));
    const searchable = await body.findByRole('dialog', {
      name: 'Status'
    });
    const input = within(searchable).getByRole('combobox');
    await waitFor(() => expect(input).toHaveFocus());
    expect(searchable.querySelector('[data-active="true"]')).toBeNull();
    await userEvent.keyboard('{ArrowDown}');
    const [first] = within(searchable).getAllByRole('option');
    await waitFor(() => expect(input).toHaveAttribute('aria-activedescendant', first.id));
  }
}`,...O.parameters?.docs?.source},description:{story:`Single choices are buttons in the plain list, and lists with search keep their arrow keys.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <Toolbar>
      <ToolbarFilter filters={inboxFilters.map(f => ({
      ...f,
      removable: true
    }))} filterState={{
      status: ['requires-action']
    }} />
    </Toolbar>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    await userEvent.click(await canvas.findByRole('button', {
      name: /Legg til/i
    }));
    await waitFor(() => expect(doc.querySelector('#tool-filter-add [role="menuitem"]')).toBeTruthy());
    const items = [...doc.querySelectorAll('#tool-filter-add [role="menuitem"]')] as HTMLElement[];
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(doc.querySelectorAll(\`[id="\${CSS.escape(item.id)}"]\`).length).toBe(1);
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => {
    const [filterState, setFilterState] = useState<FilterState>({
      status: ['unread']
    });
    return <Toolbar>
        <ToolbarFilter filters={filters.map(f => ({
        ...f,
        removable: true
      }))} filterState={filterState} onFilterStateChange={next => setFilterState(filterState.status?.length && !next.status?.length ? {} : next)} />
      </Toolbar>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const openStatus = async () => {
      await userEvent.click(await canvas.findByRole('button', {
        name: /^Status/
      }));
      const listbox = await waitFor(() => doc.getElementById('toolbar-filter-menu-status-listbox') as HTMLElement);
      await waitFor(() => expect(activeOption(listbox)).toBeTruthy());
      return listbox;
    };
    const expectRemoved = async () => {
      const add = await waitFor(() => doc.getElementById('tool-filter-add-trigger') as HTMLElement);
      await waitFor(() => expect(add).toHaveFocus());
      expect(add).toHaveAccessibleName(/^Filter fjernet: Status/);
      expect(canvas.queryByRole('button', {
        name: /^Status/
      })).toBeNull();
    };

    // Unticking the last value keeps the filter open with focus on the option, so another one can be chosen.
    const listbox = await openStatus();
    const unread = within(listbox).getByRole('option', {
      name: 'Ulest'
    });
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(unread).toHaveAttribute('aria-selected', 'false'));
    expect(unread).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(unread).toHaveAttribute('aria-selected', 'true'));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(unread).toHaveAttribute('aria-selected', 'false'));

    // Closing it removes it and moves focus.
    await userEvent.keyboard('{Escape}');
    await expectRemoved();

    // Also when it is closed with its own button, as a screen reader can do.
    await userEvent.click(doc.getElementById('tool-filter-add-trigger') as HTMLElement);
    await userEvent.click(await canvas.findByRole('menuitem', {
      name: 'Status'
    }));
    const status = await canvas.findByRole('button', {
      name: /^Status/
    });
    await waitFor(() => expect(status).toHaveAttribute('aria-expanded', 'true'));
    await userEvent.click(status);
    await expectRemoved();
  }
}`,...A.parameters?.docs?.source},description:{story:`The state drops a filter that loses its last value, like a URL does. It is removed when it closes, not under the focus.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => {
    const [filterState, setFilterState] = useState<FilterState>({
      partyScope: ['PERSONS'],
      status: ['unread']
    });
    return <Toolbar>
        <ToolbarFilter filters={filters.map(f => ({
        ...f,
        removable: true
      }))} filterState={filterState} onFilterStateChange={setFilterState} />
      </Toolbar>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    expect(await canvas.findByRole('button', {
      name: 'Fjern filter: Status'
    })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Fjern filter: Velg aktør'
    }));
    const status = await canvas.findByRole('button', {
      name: /^Filter fjernet: Velg aktør\\. Status/
    });
    await waitFor(() => expect(status).toHaveFocus());
    await userEvent.tab();
    expect(status).toHaveAccessibleName(/^Status/);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Nullstill'
    }));
    const add = await waitFor(() => doc.getElementById('tool-filter-add-trigger') as HTMLElement);
    await waitFor(() => expect(add).toHaveFocus());
    expect(add).toHaveAccessibleName(/^Alle filtre er fjernet\\. Legg til filter/);
  }
}`,...j.parameters?.docs?.source}}}})))()}N();export{k as AddMenuItemIdsAreUnique,T as DisabledMenuKeepsItsPurpose,A as EmptyFilterStaysWhileOpen,D as FullscreenIsModalDialog,S as ListboxKeyboard,C as LongListFollowsTheKeys,O as PlainListsAndSearchOnMobile,j as RemovingFiltersMovesFocusAndSaysSo,E as SearchableFilterIsDialog,w as SearchableMenuIsOnlyExpandedWhenOpen,x as TriggerButtonAria,M as __namedExportsOrder,_ as default};