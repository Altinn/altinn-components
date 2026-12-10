var F=Object.defineProperty;var n=(t,e)=>F(t,"name",{value:e,configurable:!0});import{a8 as r,ab as b,c as g}from"./iframe-4-R9Uchc.js";import{S as x}from"./SelectDateFilter-DKjsPfGN.js";import{a as i,T as l}from"./Toolbar-CXtJ5l97.js";import{i as S,t as v}from"./example.data-DU-buKyg.js";import{a as f}from"./example.hooks-BDmPBtcK.js";import{S as T}from"./Section-BOM3xlIu.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-BdKSq-uF.js";import"./MenuItem-D7ip5vpv.js";import"./CheckboxUncheckedIcon-6Z7Pn0e4.js";import"./RadioUncheckedIcon-D4UnTj59.js";import"./ItemMedia-C9pcVHNa.js";import"./Avatar-DTc2m-L-.js";import"./AvatarGroup-CSIX7Hq2.js";import"./ItemLabel-DIL21vQO.js";import"./Heading-2J_OT7ek.js";import"./useHighlightedText-Dubxt6b6.js";import"./ItemControls-CQdmyyKC.js";import"./Badge-DB6BSYpD.js";import"./Tooltip-CSapaPkU.js";import"./ChevronRight-PFHj0LpJ.js";import"./ArrowUndo-DZyvTgHD.js";import"./MenuListDivider-D3SIYYLM.js";import"./Fieldset-BBRfZOzx.js";import"./Field-CcQSziIe.js";import"./Label-DVe5uzq5.js";import"./Input-5pdyh51B.js";import"./SearchField-CDtKptCg.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-sJL0GpTE.js";import"./FieldBase-EoyQcpHv.js";import"./Typography-DERsI-Nh.js";import"./useMenu-Bd5CGlE5.js";import"./InformationSquare-DIZVbH8L.js";import"./useDropdownMenuController-CiczIT0Z.js";import"./useIsDesktop-Dez4UwX9.js";import"./Dropdown-tOuoUgip.js";import"./Plus-DJEN562l.js";import"./ButtonGroup-DnWr-CVx.js";import"./ButtonGroupDivider-D24mJsUN.js";import"./ChevronUpDown-DJ9Nvt3n.js";import"./ToolbarMenu--XzuK37w.js";import"./ToolbarSearch-Dxtzz6kM.js";import"./Paperclip-Dzt68g8a.js";import"./Eye-BRRI_9_b.js";import"./MenuHamburger-C-4eCCat.js";import"./Flex-DGtox-id.js";const{expect:s,userEvent:h,waitFor:y,within:B}=__STORYBOOK_MODULE_TEST__,xt={title:"Toolbar/ToolbarFilter",component:i,parameters:{},args:{}},m=n(()=>{const[t,e]=b.useState({}),a=S.map(o=>({...o,removable:!0}));return r.jsxs(l,{children:[r.jsx(i,{addLabel:"Legg til filter",getFilterLabel:n(o=>t?.[o]?.join(",")||"Choose "+o,"getFilterLabel"),filterState:t,onFilterStateChange:e,filters:a}),r.jsx(g,{onClick:n(()=>e({}),"onClick"),children:"Reset"})]})},"Controlled"),p=n(()=>{const t=f({filters:S?.map(e=>({...e,removable:!0})),defaultFilterState:{status:["requires-action"],unread:["true"]}});return r.jsx(l,{children:r.jsx(i,{...t})})},"Removable"),c=n(()=>{const t=[{name:"partyScope",label:"Legg til filter",title:"Velg aktør",items:[{role:"radio",name:"partyScope",groupId:"1",label:"Alle aktører",value:"ALL_PARTIES"},{role:"radio",name:"partyScope",groupId:"2",label:"Personer",value:"PERSONS"},{role:"radio",name:"partyScope",groupId:"2",label:"Virksomheter",value:"COMPANIES"}]}];return r.jsx(l,{children:r.jsx(i,{filters:t,addLabel:"Legg til filter"})})},"AccountFilter"),u=n(()=>{const t=f({filters:[{...v,as:x}],defaultFilterState:{}});return r.jsxs(l,{children:[r.jsx(i,{...t}),r.jsxs(T,{margin:"section",children:["State: ",JSON.stringify(t.filterState)]})]})},"Datepicker"),d={parameters:{screenshot:{skip:!0}},render:n(()=>{const[t,e]=b.useState({status:[],unread:["true"],time:["fromAndToDate"],fromDate:["2026-01-01"],toDate:["2026-01-31"],content:[],drafts:["true"]});return r.jsxs(l,{children:[r.jsx(i,{filters:S.map(a=>({...a,removable:!0})),filterState:t,onFilterStateChange:e}),r.jsx("output",{"data-testid":"state",children:JSON.stringify(t)})]})},"render"),play:n(async({canvasElement:t})=>{const e=B(t);s(await e.findByRole("button",{name:"Nullstill"})).toBeInTheDocument();for(let a=0;a<3;a++){const o=e.getAllByRole("button",{name:/^Fjern filter/});await h.click(o[o.length-1])}await y(()=>s(e.queryAllByRole("button",{name:/^Fjern filter/})).toHaveLength(0)),s(JSON.parse(e.getByTestId("state").textContent??"{}")).toEqual({}),s(e.queryByRole("button",{name:"Nullstill"})).not.toBeInTheDocument()},"play")},vt=["Controlled","Removable","AccountFilter","Datepicker","RemovingAFilterClearsAllItsValues"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const [filterState, setFilterState] = useState<ToolbarFilterProps['filterState']>({});
  const filters = inboxFilters.map(item => ({
    ...item,
    removable: true
  }));
  return <Toolbar>
      <ToolbarFilter addLabel="Legg til filter" getFilterLabel={name => filterState?.[name]?.join(',') || 'Choose ' + name} filterState={filterState} onFilterStateChange={setFilterState} filters={filters} />
      <Button onClick={() => setFilterState({})}>Reset</Button>
    </Toolbar>;
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const inboxFilter = useInboxFilter({
    filters: inboxFilters?.map(item => ({
      ...item,
      removable: true
    })),
    defaultFilterState: {
      status: ['requires-action'],
      unread: ['true']
    }
  });
  return <Toolbar>
      <ToolbarFilter {...inboxFilter} />
    </Toolbar>;
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  const filters = [{
    name: 'partyScope',
    label: 'Legg til filter',
    title: 'Velg aktør',
    items: [{
      role: 'radio',
      name: 'partyScope',
      groupId: '1',
      label: 'Alle aktører',
      value: 'ALL_PARTIES'
    }, {
      role: 'radio',
      name: 'partyScope',
      groupId: '2',
      label: 'Personer',
      value: 'PERSONS'
    }, {
      role: 'radio',
      name: 'partyScope',
      groupId: '2',
      label: 'Virksomheter',
      value: 'COMPANIES'
    }]
  }];
  return <Toolbar>
      <ToolbarFilter filters={filters} addLabel="Legg til filter" />
    </Toolbar>;
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
  const inboxFilter = useInboxFilter({
    filters: [{
      ...timeFilter,
      as: SelectDateFilter
    }],
    defaultFilterState: {}
  });
  return <Toolbar>
      <ToolbarFilter {...inboxFilter} />
      <Section margin="section">State: {JSON.stringify(inboxFilter.filterState)}</Section>
    </Toolbar>;
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => {
    const [filterState, setFilterState] = useState<FilterState>({
      status: [],
      unread: ['true'],
      time: ['fromAndToDate'],
      fromDate: ['2026-01-01'],
      toDate: ['2026-01-31'],
      content: [],
      drafts: ['true']
    });
    return <Toolbar>
        <ToolbarFilter filters={inboxFilters.map(item => ({
        ...item,
        removable: true
      }))} filterState={filterState} onFilterStateChange={setFilterState} />
        <output data-testid="state">{JSON.stringify(filterState)}</output>
      </Toolbar>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    expect(await canvas.findByRole('button', {
      name: 'Nullstill'
    })).toBeInTheDocument();

    // Status keeps «Ulest» under \`unread\`, Dato keeps its dates under \`fromDate\` and \`toDate\`,
    // and Inneholder keeps each option under its own name. Removed last to first.
    for (let i = 0; i < 3; i++) {
      const removeButtons = canvas.getAllByRole('button', {
        name: /^Fjern filter/
      });
      await userEvent.click(removeButtons[removeButtons.length - 1]);
    }
    await waitFor(() => expect(canvas.queryAllByRole('button', {
      name: /^Fjern filter/
    })).toHaveLength(0));
    expect(JSON.parse(canvas.getByTestId('state').textContent ?? '{}')).toEqual({});
    expect(canvas.queryByRole('button', {
      name: 'Nullstill'
    })).not.toBeInTheDocument();
  }
}`,...d.parameters?.docs?.source}}};export{c as AccountFilter,m as Controlled,u as Datepicker,p as Removable,d as RemovingAFilterClearsAllItsValues,vt as __namedExportsOrder,xt as default};
