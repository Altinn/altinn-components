var V=Object.defineProperty;var c=(a,e)=>V(a,"name",{value:e,configurable:!0});import{a7 as d,aa as D}from"./iframe-CegX3IH4.js";import{a as w,T as b}from"./Toolbar-CHizlzpA.js";import{T as S}from"./ToolbarMenu-C4hJLw8m.js";import{i as j}from"./example.data-B1OhNfxe.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-Ce9h5tWo.js";import"./useIsDesktop-BXNj2FdF.js";import"./Dropdown-DbjmKNJD.js";import"./SearchField-CGTpYoG7.js";import"./MagnifyingGlass-CeWGLMlG.js";import"./MenuListItem-D3rQK4c8.js";import"./MenuListDivider-DkzBPXl7.js";import"./MenuItem-DxBPJwsW.js";import"./CheckboxUncheckedIcon-16h6_YeW.js";import"./RadioUncheckedIcon-DnE1Xp4L.js";import"./ItemMedia-CA0v0FES.js";import"./Avatar-DvIRNtFD.js";import"./AvatarGroup-ZhbfQVbg.js";import"./ItemLabel-Bm3N4pYZ.js";import"./Heading-DbcoKLCF.js";import"./useHighlightedText-BRn3Y6eP.js";import"./ItemControls-qHfMuIc9.js";import"./Badge-BIDIVw4c.js";import"./Tooltip-BSOZPoWY.js";import"./ChevronRight-DBwq3XHL.js";import"./FieldBase-Ckblxxg8.js";import"./Typography-BpdVjn0E.js";import"./Field-isH0pNvY.js";import"./Label-Dd74I3m8.js";import"./Input-CY8QbEGH.js";import"./useMenu-CWGyHl6t.js";import"./InformationSquare-Dh_YsVEb.js";import"./Plus-l8mOxnXD.js";import"./ButtonGroup-CuHIy8Aq.js";import"./ButtonGroupDivider-DeSpPSxU.js";import"./ChevronUpDown-DPIZqo4Z.js";import"./ToolbarSearch-CyD-kP7I.js";import"./Paperclip-BSRh_fCZ.js";import"./Eye-BZuHbqPp.js";import"./MenuHamburger-FwLzAiJk.js";const{expect:t,userEvent:i,waitFor:r,within:u}=__STORYBOOK_MODULE_TEST__,Ft={title:"Toolbar/ToolbarFilter (a11y)",component:w},T=[{name:"partyScope",label:"Velg aktør",title:"Velg aktør",items:[{role:"radio",name:"partyScope",value:"ALL_PARTIES",title:"Alle aktører"},{role:"radio",name:"partyScope",value:"PERSONS",title:"Personer"}]},{name:"status",label:"Status",title:"Status",items:[{role:"checkbox",name:"status",value:"unread",title:"Ulest"},{role:"checkbox",name:"status",value:"requires-action",title:"Krever handling"}]}],p=c(a=>{const e=a.ownerDocument.activeElement;return e&&a.contains(e)?e:null},"activeOption"),x=c(a=>a.contains(a.ownerDocument.activeElement),"hasFocusInside"),h={render:c(()=>d.jsx(b,{children:d.jsx(w,{filters:T})}),"render"),play:c(async({canvasElement:a})=>{const e=u(a),s=a.ownerDocument,n=await e.findByRole("button",{name:/Velg aktør/i});t(n).toHaveAttribute("aria-haspopup","listbox"),t(n).toHaveAttribute("aria-expanded","false"),t(n).not.toHaveAttribute("aria-controls"),await i.click(n),await r(()=>t(n).toHaveAttribute("aria-expanded","true"));const o=n.getAttribute("aria-controls");t(o).toBe("toolbar-filter-menu-partyScope-listbox");const l=s.getElementById(o);t(l.getAttribute("role")).toBe("listbox"),t(l).toHaveAccessibleName("Velg aktør"),t(l).not.toHaveAttribute("aria-multiselectable"),t(u(l).getAllByRole("option")).toHaveLength(2),t(s.querySelectorAll('[role="menu"], [role="menuitemradio"], [role="menuitemcheckbox"]')).toHaveLength(0),t(l.closest('[role="dialog"]')).toBeNull();const m=await e.findByRole("button",{name:/^Status/i});await i.click(m),await r(()=>t(m).toHaveAttribute("aria-controls","toolbar-filter-menu-status-listbox")),t(m.getAttribute("aria-controls")).not.toBe(o),t(s.getElementById("toolbar-filter-menu-status-listbox")).toHaveAttribute("aria-multiselectable","true")},"play")},A={parameters:{screenshot:{skip:!0}},render:c(()=>{const[a,e]=D.useState({});return d.jsx(b,{children:d.jsx(w,{filters:T,filterState:a,onFilterStateChange:e})})},"render"),play:c(async({canvasElement:a})=>{const e=u(a),s=a.ownerDocument,n=await e.findByRole("button",{name:/^Status/i});await i.click(n);const o=await r(()=>s.getElementById("toolbar-filter-menu-status-listbox"));await r(()=>t(x(o)).toBe(!0)),await r(()=>t(p(o)).toHaveTextContent("Ulest")),t(p(o)).toHaveAttribute("role","option"),await i.keyboard("{ArrowDown}"),await r(()=>t(p(o)).toHaveTextContent("Krever handling")),await i.keyboard("{Home}"),await r(()=>t(p(o)).toHaveTextContent("Ulest")),await i.keyboard("{End}"),await r(()=>t(p(o)).toHaveTextContent("Krever handling")),await i.keyboard("u"),await r(()=>t(p(o)).toHaveTextContent("Ulest")),await i.keyboard(" "),await r(()=>t(u(o).getByRole("option",{name:"Ulest"})).toHaveAttribute("aria-selected","true")),t(n).toHaveAttribute("aria-expanded","true");const l=u(o).getByRole("option",{name:"Krever handling"});await i.click(l),await r(()=>t(l).toHaveAttribute("aria-selected","true")),await i.keyboard("{Enter}"),await r(()=>t(l).toHaveAttribute("aria-selected","false")),o.focus(),await i.tab(),await r(()=>t(n).toHaveAttribute("aria-expanded","false")),await r(()=>t(n).toHaveFocus());const m=await e.findByRole("button",{name:/Velg aktør/i});await i.click(m);const v=await r(()=>s.getElementById("toolbar-filter-menu-partyScope-listbox"));await r(()=>t(x(v)).toBe(!0)),await i.keyboard("{ArrowDown}"),await r(()=>t(p(v)).toHaveTextContent("Personer")),await i.keyboard("{Enter}"),await r(()=>t(m).toHaveAttribute("aria-expanded","false")),await r(()=>t(m).toHaveFocus())},"play")},E={parameters:{screenshot:{skip:!0}},render:c(()=>d.jsx(b,{children:d.jsx(S,{id:"long",label:"Velg",title:"Velg nummer",items:Array.from({length:40},(a,e)=>({id:`n-${e}`,title:`Nummer ${e+1}`}))})}),"render"),play:c(async({canvasElement:a})=>{const e=u(a),s=a.ownerDocument,n=await e.findByRole("button",{name:"Velg nummer: Velg"});await i.click(n);const o=u(s.body).getByRole("listbox",{name:"Velg nummer"}),l=s.getElementById("long-panel");await r(()=>t(x(o)).toBe(!0)),t(l.scrollHeight).toBeGreaterThan(l.clientHeight);const m=c(async B=>r(()=>{const R=p(o);t(R).toHaveTextContent(B);const L=R.getBoundingClientRect(),I=l.getBoundingClientRect();t(L.top).toBeGreaterThanOrEqual(I.top-1),t(L.bottom).toBeLessThanOrEqual(I.bottom+1)}),"expectActiveInView");await i.keyboard("{End}"),await m("Nummer 40"),t(l.scrollTop).toBeGreaterThan(0),await i.keyboard("{Home}"),await m("Nummer 1");for(let B=0;B<25;B++)await i.keyboard("{ArrowDown}");await m("Nummer 26"),await i.keyboard("{Escape}"),await r(()=>t(n).toHaveAttribute("aria-expanded","false")),t(o).not.toBeInTheDocument(),await i.click(n);const v=u(s.body).getByRole("listbox",{name:"Velg nummer"});await r(()=>t(x(v)).toBe(!0)),t(l.scrollTop).toBe(0),await r(()=>t(p(v)).toHaveTextContent("Nummer 1"))},"play")},y={parameters:{screenshot:{skip:!0}},render:c(()=>d.jsx(b,{children:d.jsx(S,{id:"party-picker",label:"Firma AS",title:"Endre aktør",searchable:!0,items:[{id:"firma",title:"Firma AS"},{id:"annet",title:"Annet AS"}]})}),"render"),play:c(async({canvasElement:a})=>{const e=a.ownerDocument,s=await u(a).findByRole("button",{name:"Endre aktør: Firma AS"});t(e.querySelector('[role="combobox"][aria-expanded="true"]')).toBeNull(),t(e.getElementById("party-picker-listbox")).toBeNull(),await i.click(s);const n=await u(e.body).findByRole("combobox");t(n).toHaveAttribute("aria-expanded","true");const o=e.getElementById(n.getAttribute("aria-controls")??"");t(o).toHaveAttribute("role","listbox"),await r(()=>t(n).toHaveFocus()),await i.keyboard("{Escape}"),await r(()=>t(s).toHaveFocus()),t(e.querySelector('[role="combobox"][aria-expanded="true"]')).toBeNull()},"play")},g={parameters:{screenshot:{skip:!0}},render:c(()=>d.jsxs(b,{children:[d.jsx(S,{id:"enabled-picker",label:"Firma AS",title:"Endre aktør",items:[{id:"firma",title:"Firma AS"}]}),d.jsx(S,{id:"disabled-picker",label:"Firma AS",title:"Endre aktør",disabled:!0,items:[{id:"firma",title:"Firma AS"}]})]}),"render"),play:c(async({canvasElement:a})=>{const e=u(a).getAllByRole("button",{name:"Endre aktør: Firma AS"});t(e).toHaveLength(2),t(e[0]).toBeEnabled(),t(e[1]).toBeDisabled()},"play")},F={parameters:{screenshot:{skip:!0}},render:c(()=>d.jsx(b,{children:d.jsx(w,{filters:[{name:"owner",label:"Tjenesteeier",title:"Velg tjenesteeier",searchable:!0,search:{name:"owner-search",placeholder:"Søk"},items:[{role:"checkbox",name:"owner",value:"skatt",title:"Skatteetaten"},{role:"checkbox",name:"owner",value:"nav",title:"NAV"}]}]})}),"render"),play:c(async({canvasElement:a})=>{const e=u(a),s=a.ownerDocument,n=await e.findByRole("button",{name:/Tjenesteeier/i});t(n).toHaveAttribute("aria-haspopup","dialog"),await i.click(n);const o=await u(s.body).findByRole("dialog",{name:"Velg tjenesteeier"});t(n).toHaveAttribute("aria-controls",o.id),t(o).not.toHaveAttribute("aria-modal");const l=u(o).getByRole("combobox",{name:"Søk"}),m=u(o).getByRole("listbox");await r(()=>t(l).toHaveFocus()),t(l).toHaveAttribute("aria-controls",m.id),t(m.id).toBe("toolbar-filter-menu-owner-listbox"),t(s.querySelectorAll('[role="menu"]')).toHaveLength(0),await i.keyboard("{ArrowDown}"),await r(()=>t(l.getAttribute("aria-activedescendant")).toBeTruthy()),await i.keyboard("n a"),t(l).toHaveValue("n a"),await i.clear(l),l.focus(),await i.tab(),await r(()=>t(n).toHaveAttribute("aria-expanded","false")),await r(()=>t(n).toHaveFocus())},"play")},f={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:c(()=>d.jsx(b,{children:d.jsx(w,{filters:T})}),"render"),play:c(async({canvasElement:a})=>{const e=u(a),s=a.ownerDocument;t(window.innerWidth).toBeLessThan(1024);const n=await e.findByRole("button",{name:/^Status/i});t(n).toHaveAttribute("aria-haspopup","dialog"),await i.click(n);const o=await u(s.body).findByRole("dialog",{name:"Status"});t(o.tagName).toBe("DIALOG"),t(o.matches(":modal")).toBe(!0),t(n).toHaveAttribute("aria-controls",o.id);const l=u(o).getByRole("listbox");await r(()=>t(x(l)).toBe(!0)),n.focus(),t(n).not.toHaveFocus(),t(x(l)).toBe(!0),t(n).toHaveAttribute("aria-expanded","true"),await i.click(u(o).getByRole("button",{name:/Lukk|Close/})),await r(()=>t(n).toHaveAttribute("aria-expanded","false")),t(o.matches(":modal")).toBe(!1),await r(()=>t(n).toHaveFocus())},"play")},k={render:c(()=>d.jsx(b,{children:d.jsx(w,{filters:j.map(a=>({...a,removable:!0})),filterState:{status:["requires-action"]}})}),"render"),play:c(async({canvasElement:a})=>{const e=u(a),s=a.ownerDocument;await i.click(await e.findByRole("button",{name:/Legg til/i})),await r(()=>t(s.querySelector('#tool-filter-add [role="menuitem"]')).toBeTruthy());const n=[...s.querySelectorAll('#tool-filter-add [role="menuitem"]')];t(n.length).toBeGreaterThan(0);for(const o of n)t(s.querySelectorAll(`[id="${CSS.escape(o.id)}"]`).length).toBe(1)},"play")},H={parameters:{screenshot:{skip:!0}},render:c(()=>{const[a,e]=D.useState({partyScope:["PERSONS"],status:["unread"]});return d.jsx(b,{children:d.jsx(w,{filters:T.map(s=>({...s,removable:!0})),filterState:a,onFilterStateChange:e})})},"render"),play:c(async({canvasElement:a})=>{const e=u(a),s=a.ownerDocument;t(await e.findByRole("button",{name:"Fjern filter: Status"})).toBeInTheDocument(),await i.click(e.getByRole("button",{name:"Fjern filter: Velg aktør"}));const n=await e.findByRole("button",{name:/^Filter fjernet: Velg aktør\. Status/});await r(()=>t(n).toHaveFocus()),await i.tab(),t(n).toHaveAccessibleName(/^Status/),await i.click(e.getByRole("button",{name:"Nullstill"}));const o=await r(()=>s.getElementById("tool-filter-add-trigger"));await r(()=>t(o).toHaveFocus()),t(o).toHaveAccessibleName(/^Alle filtre er fjernet\. Legg til filter/)},"play")},ft=["TriggerButtonAria","ListboxKeyboard","LongListFollowsTheKeys","SearchableMenuIsOnlyExpandedWhenOpen","DisabledMenuKeepsItsPurpose","SearchableFilterIsDialog","FullscreenIsModalDialog","AddMenuItemIdsAreUnique","RemovingFiltersMovesFocusAndSaysSo"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:"A closed searchable picker renders no search field and no list, so nothing says it is expanded.",...y.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:"A disabled picker has the same name as an enabled one.",...g.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
    const listbox = within(dialog).getByRole('listbox');
    await waitFor(() => expect(hasFocusInside(listbox)).toBe(true));
    statusBtn.focus();
    expect(statusBtn).not.toHaveFocus();
    expect(hasFocusInside(listbox)).toBe(true);

    // The browser keeps Tab inside a modal dialog, but a synthetic Tab does not, so it is not checked.
    expect(statusBtn).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(within(dialog).getByRole('button', {
      name: /Lukk|Close/
    }));
    await waitFor(() => expect(statusBtn).toHaveAttribute('aria-expanded', 'false'));
    expect(dialog.matches(':modal')).toBe(false);
    await waitFor(() => expect(statusBtn).toHaveFocus());
  }
}`,...f.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}};export{k as AddMenuItemIdsAreUnique,g as DisabledMenuKeepsItsPurpose,f as FullscreenIsModalDialog,A as ListboxKeyboard,E as LongListFollowsTheKeys,H as RemovingFiltersMovesFocusAndSaysSo,F as SearchableFilterIsDialog,y as SearchableMenuIsOnlyExpandedWhenOpen,h as TriggerButtonAria,ft as __namedExportsOrder,Ft as default};
