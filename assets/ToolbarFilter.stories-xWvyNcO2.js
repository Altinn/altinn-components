var F=Object.defineProperty;var o=(e,t)=>F(e,"name",{value:t,configurable:!0});import{a8 as r,ab as f,c as g}from"./iframe-k5EFpjK1.js";import{S as x}from"./SelectDateFilter-aZDqdh_F.js";import{a as i,T as c}from"./Toolbar-B9nJ_Zax.js";import{i as S,t as v}from"./example.data-BXeq7_iy.js";import{a as b}from"./example.hooks-lu_4UYPz.js";import{S as T}from"./Section-DuHFHZ3h.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-BJlQ8eDm.js";import"./MenuItem-CuzxwhsI.js";import"./CheckboxUncheckedIcon-HRIgWtsd.js";import"./RadioUncheckedIcon-CATV5ZnJ.js";import"./ItemMedia-Cwj4zDK5.js";import"./Avatar-DKaGLKir.js";import"./AvatarGroup-C1Fyem9_.js";import"./ItemLabel-Bm1mqieS.js";import"./Heading-jZpdfNY8.js";import"./useHighlightedText-BFCAckf1.js";import"./ItemControls-BJ0dn1B5.js";import"./Badge-DilXyUO9.js";import"./Tooltip-hAUsN-Z5.js";import"./ChevronRight-BfESjAU-.js";import"./ArrowUndo-BTRfyz-p.js";import"./MenuListDivider-Di250V8h.js";import"./Fieldset-Ct-SKTzM.js";import"./Field-DeC8Naf-.js";import"./Label-CmmrZ1z_.js";import"./Input-Vc4fSVYy.js";import"./formatDateRange-Da_SbIi6.js";import"./SearchField-8REXsHxa.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-0aqtlrvP.js";import"./FieldBase-CE36pDHc.js";import"./Typography-BaJrv4Pd.js";import"./useMenu-vNw-nrFK.js";import"./InformationSquare-4KOtyGJv.js";import"./useIsDesktop-CWGo5r5H.js";import"./useDropdownMenuController-Bn5MR7oH.js";import"./Dropdown-J0FGP4XU.js";import"./Plus-ATCYMnCm.js";import"./ButtonGroup-AE_2UI7_.js";import"./ButtonGroupDivider-DTxUjFxm.js";import"./ChevronUpDown-idG6d0vb.js";import"./ToolbarMenu-CWX41zX8.js";import"./ToolbarSearch-CA9qxcVZ.js";import"./Paperclip-CVOWxfsr.js";import"./Eye-DKpV9tln.js";import"./MenuHamburger-C4rcicuH.js";import"./Flex-B27rCANn.js";const{expect:u,userEvent:h,waitFor:y,within:I}=__STORYBOOK_MODULE_TEST__,ve={title:"Toolbar/ToolbarFilter",component:i,parameters:{},args:{}},l=o(()=>{const[e,t]=f.useState({}),a=S.map(n=>({...n,removable:!0}));return r.jsxs(c,{children:[r.jsx(i,{addLabel:"Legg til filter",getFilterLabel:o(n=>e?.[n]?.join(",")||"Choose "+n,"getFilterLabel"),filterState:e,onFilterStateChange:t,filters:a}),r.jsx(g,{onClick:o(()=>t({}),"onClick"),children:"Reset"})]})},"Controlled"),s=o(()=>{const e=b({filters:S?.map(t=>({...t,removable:!0})),defaultFilterState:{status:["requires-action"],unread:["true"]}});return r.jsx(c,{children:r.jsx(i,{...e})})},"Removable"),m=o(()=>{const e=[{name:"partyScope",label:"Legg til filter",title:"Velg aktør",items:[{role:"radio",name:"partyScope",groupId:"1",label:"Alle aktører",value:"ALL_PARTIES"},{role:"radio",name:"partyScope",groupId:"2",label:"Personer",value:"PERSONS"},{role:"radio",name:"partyScope",groupId:"2",label:"Virksomheter",value:"COMPANIES"}]}];return r.jsx(c,{children:r.jsx(i,{filters:e,addLabel:"Legg til filter"})})},"AccountFilter"),p=o(()=>{const e=b({filters:[{...v,as:x}],defaultFilterState:{}});return r.jsxs(c,{children:[r.jsx(i,{...e}),r.jsxs(T,{margin:"section",children:["State: ",JSON.stringify(e.filterState)]})]})},"Datepicker"),d={parameters:{screenshot:{skip:!0}},render:o(()=>{const[e,t]=f.useState({status:[],unread:["true"],time:["fromAndToDate"],fromDate:["2026-01-01"],toDate:["2026-01-31"],content:[],drafts:["true"]});return r.jsxs(c,{children:[r.jsx(i,{filters:S.map(a=>({...a,removable:!0})),filterState:e,onFilterStateChange:t}),r.jsx("output",{"data-testid":"state",children:JSON.stringify(e)})]})},"render"),play:o(async({canvasElement:e})=>{const t=I(e);u(await t.findByRole("button",{name:"Nullstill"})).toBeInTheDocument();for(let a=0;a<3;a++){const n=t.getAllByRole("button",{name:/^Fjern filter/});await h.click(n[n.length-1])}await y(()=>u(t.queryAllByRole("button",{name:/^Fjern filter/})).toHaveLength(0)),u(JSON.parse(t.getByTestId("state").textContent??"{}")).toEqual({}),u(t.queryByRole("button",{name:"Nullstill"})).not.toBeInTheDocument()},"play")};l.__docgenInfo={description:"",methods:[],displayName:"Controlled"};s.__docgenInfo={description:"",methods:[],displayName:"Removable"};m.__docgenInfo={description:"",methods:[],displayName:"AccountFilter"};p.__docgenInfo={description:"",methods:[],displayName:"Datepicker"};const Te=["Controlled","Removable","AccountFilter","Datepicker","RemovingAFilterClearsAllItsValues"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  const [filterState, setFilterState] = useState<ToolbarFilterProps['filterState']>({});
  const filters = inboxFilters.map(item => ({
    ...item,
    removable: true
  }));
  return <Toolbar>
      <ToolbarFilter addLabel="Legg til filter" getFilterLabel={name => filterState?.[name]?.join(',') || 'Choose ' + name} filterState={filterState} onFilterStateChange={setFilterState} filters={filters} />
      <Button onClick={() => setFilterState({})}>Reset</Button>
    </Toolbar>;
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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
}`,...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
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
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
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
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};export{m as AccountFilter,l as Controlled,p as Datepicker,s as Removable,d as RemovingAFilterClearsAllItsValues,Te as __namedExportsOrder,ve as default};
