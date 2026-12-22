var V=Object.defineProperty;var u=(o,t)=>V(o,"name",{value:t,configurable:!0});import{a8 as m,ab as D}from"./iframe-CPORVPK8.js";import{a as y,T as v}from"./Toolbar-CCCXtgVH.js";import{T as I}from"./ToolbarMenu-BY4Hppvq.js";import{i as j}from"./example.data-DAWfkb7_.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./useIsDesktop-CMDeFUCI.js";import"./useDropdownMenuController-C8jVEN-m.js";import"./Dropdown-DjL3XHdx.js";import"./SearchField-BJ1FRK4R.js";import"./MagnifyingGlass-DYrOsvRO.js";import"./MenuListItem-CCxAdjBk.js";import"./MenuListDivider-HYp2ZsUB.js";import"./MenuItem-xZUqruUB.js";import"./CheckboxUncheckedIcon-CAfYvaqf.js";import"./RadioUncheckedIcon-VQ154gOV.js";import"./ItemMedia-QEOLLv-5.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./ItemLabel-Bt-oP6Lw.js";import"./Heading-BaVk7fgW.js";import"./useHighlightedText-DZMnP7Ga.js";import"./ItemControls-B_hKk4pk.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./ChevronRight-B3aTFaX6.js";import"./FieldBase-BTuCbr1j.js";import"./Typography-Br8UBFzc.js";import"./Field-BNuI9Ygy.js";import"./Label-CbefJ57X.js";import"./Input-TVY7jdwj.js";import"./useMenu-ClkFUWOv.js";import"./InformationSquare-wr03nNe7.js";import"./Plus-C7xCcN6D.js";import"./ButtonGroup-B6VmL4b1.js";import"./ButtonGroupDivider-C0YaEVLG.js";import"./ChevronUpDown-66spc53G.js";import"./ToolbarSearch-CnAavUtn.js";import"./Paperclip-B9evdnqS.js";import"./Eye-rpH7RNJ8.js";import"./MenuHamburger-BzVKTcOf.js";const{expect:e,userEvent:n,waitFor:r,within:l}=__STORYBOOK_MODULE_TEST__,Se={title:"Toolbar/ToolbarFilter (a11y)",component:y},x=[{name:"partyScope",label:"Velg aktør",title:"Velg aktør",items:[{role:"radio",name:"partyScope",value:"ALL_PARTIES",title:"Alle aktører"},{role:"radio",name:"partyScope",value:"PERSONS",title:"Personer"}]},{name:"status",label:"Status",title:"Status",items:[{role:"checkbox",name:"status",value:"unread",title:"Ulest"},{role:"checkbox",name:"status",value:"requires-action",title:"Krever handling"}]}],w=u(o=>{const t=o.ownerDocument.activeElement;return t&&o.contains(t)?t:null},"activeOption"),E=u(o=>o.contains(o.ownerDocument.activeElement),"hasFocusInside"),S={render:u(()=>m.jsx(v,{children:m.jsx(y,{filters:x})}),"render"),play:u(async({canvasElement:o})=>{const t=l(o),s=o.ownerDocument,i=await t.findByRole("button",{name:/Velg aktør/i});e(i).toHaveAttribute("aria-haspopup","listbox"),e(i).toHaveAttribute("aria-expanded","false"),e(i).not.toHaveAttribute("aria-controls"),await n.click(i),await r(()=>e(i).toHaveAttribute("aria-expanded","true"));const a=i.getAttribute("aria-controls");e(a).toBe("toolbar-filter-menu-partyScope-listbox");const c=s.getElementById(a);e(c.getAttribute("role")).toBe("listbox"),e(c).toHaveAccessibleName("Velg aktør"),e(c).not.toHaveAttribute("aria-multiselectable"),e(l(c).getAllByRole("option")).toHaveLength(2),e(s.querySelectorAll('[role="menu"], [role="menuitemradio"], [role="menuitemcheckbox"]')).toHaveLength(0),e(c.closest('[role="dialog"]')).toBeNull();const d=await t.findByRole("button",{name:/^Status/i});await n.click(d),await r(()=>e(d).toHaveAttribute("aria-controls","toolbar-filter-menu-status-listbox")),e(d.getAttribute("aria-controls")).not.toBe(a),e(s.getElementById("toolbar-filter-menu-status-listbox")).toHaveAttribute("aria-multiselectable","true")},"play")},A={parameters:{screenshot:{skip:!0}},render:u(()=>{const[o,t]=D.useState({});return m.jsx(v,{children:m.jsx(y,{filters:x,filterState:o,onFilterStateChange:t})})},"render"),play:u(async({canvasElement:o})=>{const t=l(o),s=o.ownerDocument,i=await t.findByRole("button",{name:/^Status/i});await n.click(i);const a=await r(()=>s.getElementById("toolbar-filter-menu-status-listbox"));await r(()=>e(E(a)).toBe(!0)),await r(()=>e(w(a)).toHaveTextContent("Ulest")),e(w(a)).toHaveAttribute("role","option"),await n.keyboard("{ArrowDown}"),await r(()=>e(w(a)).toHaveTextContent("Krever handling")),await n.keyboard("{Home}"),await r(()=>e(w(a)).toHaveTextContent("Ulest")),await n.keyboard("{End}"),await r(()=>e(w(a)).toHaveTextContent("Krever handling")),await n.keyboard("u"),await r(()=>e(w(a)).toHaveTextContent("Ulest")),await n.keyboard(" "),await r(()=>e(l(a).getByRole("option",{name:"Ulest"})).toHaveAttribute("aria-selected","true")),e(i).toHaveAttribute("aria-expanded","true");const c=l(a).getByRole("option",{name:"Krever handling"});await n.click(c),await r(()=>e(c).toHaveAttribute("aria-selected","true")),await n.keyboard("{Enter}"),await r(()=>e(c).toHaveAttribute("aria-selected","false")),a.focus(),await n.tab(),await r(()=>e(i).toHaveAttribute("aria-expanded","false")),await r(()=>e(i).toHaveFocus());const d=await t.findByRole("button",{name:/Velg aktør/i});await n.click(d);const b=await r(()=>s.getElementById("toolbar-filter-menu-partyScope-listbox"));await r(()=>e(E(b)).toBe(!0)),await n.keyboard("{ArrowDown}"),await r(()=>e(w(b)).toHaveTextContent("Personer")),await n.keyboard("{Enter}"),await r(()=>e(d).toHaveAttribute("aria-expanded","false")),await r(()=>e(d).toHaveFocus())},"play")},F={parameters:{screenshot:{skip:!0}},render:u(()=>m.jsx(v,{children:m.jsx(I,{id:"long",label:"Velg",title:"Velg nummer",items:Array.from({length:40},(o,t)=>({id:`n-${t}`,title:`Nummer ${t+1}`}))})}),"render"),play:u(async({canvasElement:o})=>{const t=l(o),s=o.ownerDocument,i=await t.findByRole("button",{name:"Velg nummer: Velg"});await n.click(i);const a=l(s.body).getByRole("listbox",{name:"Velg nummer"}),c=s.getElementById("long-panel");await r(()=>e(E(a)).toBe(!0)),e(c.scrollHeight).toBeGreaterThan(c.clientHeight);const d=u(async p=>r(()=>{const f=w(a);e(f).toHaveTextContent(p);const N=f.getBoundingClientRect(),q=c.getBoundingClientRect();e(N.top).toBeGreaterThanOrEqual(q.top-1),e(N.bottom).toBeLessThanOrEqual(q.bottom+1)}),"expectActiveInView");await n.keyboard("{End}"),await d("Nummer 40"),e(c.scrollTop).toBeGreaterThan(0),await n.keyboard("{Home}"),await d("Nummer 1");for(let p=0;p<25;p++)await n.keyboard("{ArrowDown}");await d("Nummer 26"),await n.keyboard("{Escape}"),await r(()=>e(i).toHaveAttribute("aria-expanded","false")),e(a).not.toBeInTheDocument(),await n.click(i);const b=l(s.body).getByRole("listbox",{name:"Velg nummer"});await r(()=>e(E(b)).toBe(!0)),e(c.scrollTop).toBe(0),await r(()=>e(w(b)).toHaveTextContent("Nummer 1"))},"play")},g={parameters:{screenshot:{skip:!0}},render:u(()=>m.jsx(v,{children:m.jsx(I,{id:"party-picker",label:"Firma AS",title:"Endre aktør",searchable:!0,items:[{id:"firma",title:"Firma AS"},{id:"annet",title:"Annet AS"}]})}),"render"),play:u(async({canvasElement:o})=>{const t=o.ownerDocument,s=await l(o).findByRole("button",{name:"Endre aktør: Firma AS"});e(t.querySelector('[role="combobox"][aria-expanded="true"]')).toBeNull(),e(t.getElementById("party-picker-listbox")).toBeNull(),await n.click(s);const i=await l(t.body).findByRole("combobox");e(i).toHaveAttribute("aria-expanded","true");const a=t.getElementById(i.getAttribute("aria-controls")??"");e(a).toHaveAttribute("role","listbox"),await r(()=>e(i).toHaveFocus()),await n.keyboard("{Escape}"),await r(()=>e(s).toHaveFocus()),e(t.querySelector('[role="combobox"][aria-expanded="true"]')).toBeNull()},"play")},B={parameters:{screenshot:{skip:!0}},render:u(()=>m.jsxs(v,{children:[m.jsx(I,{id:"enabled-picker",label:"Firma AS",title:"Endre aktør",items:[{id:"firma",title:"Firma AS"}]}),m.jsx(I,{id:"disabled-picker",label:"Firma AS",title:"Endre aktør",disabled:!0,items:[{id:"firma",title:"Firma AS"}]})]}),"render"),play:u(async({canvasElement:o})=>{const t=l(o).getAllByRole("button",{name:"Endre aktør: Firma AS"});e(t).toHaveLength(2),e(t[0]).toBeEnabled(),e(t[1]).toBeDisabled()},"play")},H={parameters:{screenshot:{skip:!0}},render:u(()=>m.jsx(v,{children:m.jsx(y,{filters:[{name:"owner",label:"Tjenesteeier",title:"Velg tjenesteeier",searchable:!0,search:{name:"owner-search",placeholder:"Søk"},items:[{role:"checkbox",name:"owner",value:"skatt",title:"Skatteetaten"},{role:"checkbox",name:"owner",value:"nav",title:"NAV"}]}]})}),"render"),play:u(async({canvasElement:o})=>{const t=l(o),s=o.ownerDocument,i=await t.findByRole("button",{name:/Tjenesteeier/i});e(i).toHaveAttribute("aria-haspopup","dialog"),await n.click(i);const a=await l(s.body).findByRole("dialog",{name:"Velg tjenesteeier"});e(i).toHaveAttribute("aria-controls",a.id),e(a).not.toHaveAttribute("aria-modal");const c=l(a).getByRole("combobox",{name:"Søk"}),d=l(a).getByRole("listbox");await r(()=>e(c).toHaveFocus()),e(c).toHaveAttribute("aria-controls",d.id),e(d.id).toBe("toolbar-filter-menu-owner-listbox"),e(s.querySelectorAll('[role="menu"]')).toHaveLength(0),await n.keyboard("{ArrowDown}"),await r(()=>e(c.getAttribute("aria-activedescendant")).toBeTruthy()),await n.keyboard("n a"),e(c).toHaveValue("n a"),await n.clear(c),c.focus(),await n.tab(),await r(()=>e(i).toHaveAttribute("aria-expanded","false")),await r(()=>e(i).toHaveFocus())},"play")},T={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:A.render,play:u(async({canvasElement:o})=>{const t=l(o),s=o.ownerDocument;e(window.innerWidth).toBeLessThan(1024);const i=await t.findByRole("button",{name:/^Status/i});e(i).toHaveAttribute("aria-haspopup","dialog"),await n.click(i);const a=await l(s.body).findByRole("dialog",{name:"Status"});e(a.tagName).toBe("DIALOG"),e(a.matches(":modal")).toBe(!0),e(i).toHaveAttribute("aria-controls",a.id),await r(()=>e(a).toHaveFocus()),i.focus(),e(i).not.toHaveFocus(),e(E(a)).toBe(!0),e(a.querySelector('[role="listbox"], [role="option"], [role="menu"]')).toBeNull();const[c,d]=l(a).getAllByRole("checkbox");await n.keyboard("{ArrowDown}"),e(a.querySelector('[data-active="true"]')).toBeNull(),l(a).getByRole("button",{name:/Lukk|Close/}).focus(),await n.tab(),e(c).toHaveFocus(),await n.tab(),e(d).toHaveFocus(),await n.keyboard("{Enter}"),await r(()=>e(d).toBeChecked()),await n.keyboard(" "),await r(()=>e(d).not.toBeChecked()),e(a.querySelector('[data-active="true"]')).toBeNull(),e(i).toHaveAttribute("aria-expanded","true"),await n.click(l(a).getByRole("button",{name:/Lukk|Close/})),await r(()=>e(i).toHaveAttribute("aria-expanded","false")),e(a.matches(":modal")).toBe(!1),await r(()=>e(i).toHaveFocus())},"play")},h={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:u(()=>m.jsx(v,{children:m.jsx(y,{filters:[x[0],{...x[1],searchable:!0,search:{name:"search"}},{...x[1],name:"other",label:"Annet",title:"Annet",removable:!0}],filterState:{partyScope:["ALL_PARTIES"]}})}),"render"),play:u(async({canvasElement:o})=>{const t=l(o),s=l(o.ownerDocument.body),i=u(f=>n.click(l(f).getByRole("button",{name:/Lukk|Close/})),"close");await n.click(await t.findByRole("button",{name:/^Velg aktør/}));const a=await s.findByRole("dialog",{name:"Velg aktør"});e(l(a).queryByRole("radio")).toBeNull(),e(l(a).getByRole("button",{name:"Alle aktører"})).toHaveAttribute("aria-current","true"),e(l(a).getByRole("button",{name:"Personer"})).not.toHaveAttribute("aria-current"),await i(a),await n.click(t.getByRole("button",{name:/Legg til/i}));const c=await s.findByRole("dialog",{name:/Legg til/i});e(c.querySelector('[role="menu"], [role="menuitem"], [data-active="true"]')).toBeNull(),e(l(c).getByRole("button",{name:"Annet"})).toHaveAttribute("tabindex","0"),await i(c),await n.click(t.getByRole("button",{name:/^Status/}));const d=await s.findByRole("dialog",{name:"Status"}),b=l(d).getByRole("combobox");await r(()=>e(b).toHaveFocus()),e(d.querySelector('[data-active="true"]')).toBeNull(),await n.keyboard("{ArrowDown}");const[p]=l(d).getAllByRole("option");await r(()=>e(b).toHaveAttribute("aria-activedescendant",p.id))},"play")},R={render:u(()=>m.jsx(v,{children:m.jsx(y,{filters:j.map(o=>({...o,removable:!0})),filterState:{status:["requires-action"]}})}),"render"),play:u(async({canvasElement:o})=>{const t=l(o),s=o.ownerDocument;await n.click(await t.findByRole("button",{name:/Legg til/i})),await r(()=>e(s.querySelector('#tool-filter-add [role="menuitem"]')).toBeTruthy());const i=[...s.querySelectorAll('#tool-filter-add [role="menuitem"]')];e(i.length).toBeGreaterThan(0);for(const a of i)e(s.querySelectorAll(`[id="${CSS.escape(a.id)}"]`).length).toBe(1)},"play")},k={parameters:{screenshot:{skip:!0}},render:u(()=>{const[o,t]=D.useState({status:["unread"]});return m.jsx(v,{children:m.jsx(y,{filters:x.map(s=>({...s,removable:!0})),filterState:o,onFilterStateChange:u(s=>t(o.status?.length&&!s.status?.length?{}:s),"onFilterStateChange")})})},"render"),play:u(async({canvasElement:o})=>{const t=l(o),s=o.ownerDocument,i=u(async()=>{await n.click(await t.findByRole("button",{name:/^Status/}));const p=await r(()=>s.getElementById("toolbar-filter-menu-status-listbox"));return await r(()=>e(w(p)).toBeTruthy()),p},"openStatus"),a=u(async()=>{const p=await r(()=>s.getElementById("tool-filter-add-trigger"));await r(()=>e(p).toHaveFocus()),e(p).toHaveAccessibleName(/^Filter fjernet: Status/),e(t.queryByRole("button",{name:/^Status/})).toBeNull()},"expectRemoved"),c=await i(),d=l(c).getByRole("option",{name:"Ulest"});await n.keyboard("{Enter}"),await r(()=>e(d).toHaveAttribute("aria-selected","false")),e(d).toHaveFocus(),await n.keyboard("{Enter}"),await r(()=>e(d).toHaveAttribute("aria-selected","true")),await n.keyboard("{Enter}"),await r(()=>e(d).toHaveAttribute("aria-selected","false")),await n.keyboard("{Escape}"),await a(),await n.click(s.getElementById("tool-filter-add-trigger")),await n.click(await t.findByRole("menuitem",{name:"Status"}));const b=await t.findByRole("button",{name:/^Status/});await r(()=>e(b).toHaveAttribute("aria-expanded","true")),await n.click(b),await a()},"play")},L={parameters:{screenshot:{skip:!0}},render:u(()=>{const[o,t]=D.useState({partyScope:["PERSONS"],status:["unread"]});return m.jsx(v,{children:m.jsx(y,{filters:x.map(s=>({...s,removable:!0})),filterState:o,onFilterStateChange:t})})},"render"),play:u(async({canvasElement:o})=>{const t=l(o),s=o.ownerDocument;e(await t.findByRole("button",{name:"Fjern filter: Status"})).toBeInTheDocument(),await n.click(t.getByRole("button",{name:"Fjern filter: Velg aktør"}));const i=await t.findByRole("button",{name:/^Filter fjernet: Velg aktør\. Status/});await r(()=>e(i).toHaveFocus()),await n.tab(),e(i).toHaveAccessibleName(/^Status/),await n.click(t.getByRole("button",{name:"Nullstill"}));const a=await r(()=>s.getElementById("tool-filter-add-trigger"));await r(()=>e(a).toHaveFocus()),e(a).toHaveAccessibleName(/^Alle filtre er fjernet\. Legg til filter/)},"play")},Fe=["TriggerButtonAria","ListboxKeyboard","LongListFollowsTheKeys","SearchableMenuIsOnlyExpandedWhenOpen","DisabledMenuKeepsItsPurpose","SearchableFilterIsDialog","FullscreenIsModalDialog","PlainListsAndSearchOnMobile","AddMenuItemIdsAreUnique","EmptyFilterStaysWhileOpen","RemovingFiltersMovesFocusAndSaysSo"];S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:"A closed searchable picker renders no search field and no list, so nothing says it is expanded.",...g.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:"A disabled picker has the same name as an enabled one.",...B.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source},description:{story:"Single choices are buttons in the plain list, and lists with search keep their arrow keys.",...h.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:"The state drops a filter that loses its last value, like a URL does. It is removed when it closes, not under the focus.",...k.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};export{R as AddMenuItemIdsAreUnique,B as DisabledMenuKeepsItsPurpose,k as EmptyFilterStaysWhileOpen,T as FullscreenIsModalDialog,A as ListboxKeyboard,F as LongListFollowsTheKeys,h as PlainListsAndSearchOnMobile,L as RemovingFiltersMovesFocusAndSaysSo,H as SearchableFilterIsDialog,g as SearchableMenuIsOnlyExpandedWhenOpen,S as TriggerButtonAria,Fe as __namedExportsOrder,Se as default};
