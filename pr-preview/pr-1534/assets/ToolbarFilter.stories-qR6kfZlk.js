var F=Object.defineProperty;var o=(e,t)=>F(e,"name",{value:t,configurable:!0});import{a8 as r,ab as f,c as g}from"./iframe-vf5ixicp.js";import{S as x}from"./SelectDateFilter-B8Xj0yD_.js";import{a as i,T as c}from"./Toolbar-7fkNtJl0.js";import{i as S,t as v}from"./example.data-DinJuc8B.js";import{a as b}from"./example.hooks-RZ4T9-uV.js";import{S as T}from"./Section-CR1yofhd.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-CAEf1Ujo.js";import"./MenuItem-Bq_zImYP.js";import"./CheckboxUncheckedIcon-DBhuC2gp.js";import"./RadioUncheckedIcon-DbGRisVu.js";import"./ItemMedia-D4LlQINp.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./ItemLabel-ejbGYqwV.js";import"./Heading-BHNG5YII.js";import"./useHighlightedText-C53LbO-a.js";import"./ItemControls-PrPzK3Yu.js";import"./Badge-CGwnorrt.js";import"./Tooltip-wLb_8Axd.js";import"./ChevronRight-CkHSJA7N.js";import"./ArrowUndo-C8ZNNBBU.js";import"./MenuListDivider-Dq2LUqXu.js";import"./Fieldset-D-ShSgaS.js";import"./Field-CWeGMxG4.js";import"./Label-B1ieeC55.js";import"./Input-AoWP1lt3.js";import"./SearchField-Bd0XDH26.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-BVuRUbna.js";import"./FieldBase-DZXfv0yn.js";import"./Typography-BISKs74B.js";import"./useMenu-DOZ9EHkl.js";import"./InformationSquare-BJ5Bdc_P.js";import"./useDropdownMenuController-q8D_sibU.js";import"./useIsDesktop-DpJ1U1FR.js";import"./Dropdown-DKGCOdxm.js";import"./Plus-CuzohUUf.js";import"./ButtonGroup-DgKdrCLj.js";import"./ButtonGroupDivider-DXlkF6MJ.js";import"./ChevronUpDown-Cr9Dwg34.js";import"./ToolbarMenu-DgFGY-TU.js";import"./ToolbarSearch-BCDuBNhg.js";import"./Paperclip-B0RnC2-I.js";import"./Eye-BiGV9Bz2.js";import"./MenuHamburger-J7vmUDBw.js";import"./Flex-0ngLpnct.js";const{expect:u,userEvent:h,waitFor:y,within:I}=__STORYBOOK_MODULE_TEST__,xe={title:"Toolbar/ToolbarFilter",component:i,parameters:{},args:{}},l=o(()=>{const[e,t]=f.useState({}),a=S.map(n=>({...n,removable:!0}));return r.jsxs(c,{children:[r.jsx(i,{addLabel:"Legg til filter",getFilterLabel:o(n=>e?.[n]?.join(",")||"Choose "+n,"getFilterLabel"),filterState:e,onFilterStateChange:t,filters:a}),r.jsx(g,{onClick:o(()=>t({}),"onClick"),children:"Reset"})]})},"Controlled"),s=o(()=>{const e=b({filters:S?.map(t=>({...t,removable:!0})),defaultFilterState:{status:["requires-action"],unread:["true"]}});return r.jsx(c,{children:r.jsx(i,{...e})})},"Removable"),m=o(()=>{const e=[{name:"partyScope",label:"Legg til filter",title:"Velg aktør",items:[{role:"radio",name:"partyScope",groupId:"1",label:"Alle aktører",value:"ALL_PARTIES"},{role:"radio",name:"partyScope",groupId:"2",label:"Personer",value:"PERSONS"},{role:"radio",name:"partyScope",groupId:"2",label:"Virksomheter",value:"COMPANIES"}]}];return r.jsx(c,{children:r.jsx(i,{filters:e,addLabel:"Legg til filter"})})},"AccountFilter"),p=o(()=>{const e=b({filters:[{...v,as:x}],defaultFilterState:{}});return r.jsxs(c,{children:[r.jsx(i,{...e}),r.jsxs(T,{margin:"section",children:["State: ",JSON.stringify(e.filterState)]})]})},"Datepicker"),d={parameters:{screenshot:{skip:!0}},render:o(()=>{const[e,t]=f.useState({status:[],unread:["true"],time:["fromAndToDate"],fromDate:["2026-01-01"],toDate:["2026-01-31"],content:[],drafts:["true"]});return r.jsxs(c,{children:[r.jsx(i,{filters:S.map(a=>({...a,removable:!0})),filterState:e,onFilterStateChange:t}),r.jsx("output",{"data-testid":"state",children:JSON.stringify(e)})]})},"render"),play:o(async({canvasElement:e})=>{const t=I(e);u(await t.findByRole("button",{name:"Nullstill"})).toBeInTheDocument();for(let a=0;a<3;a++){const n=t.getAllByRole("button",{name:/^Fjern filter/});await h.click(n[n.length-1])}await y(()=>u(t.queryAllByRole("button",{name:/^Fjern filter/})).toHaveLength(0)),u(JSON.parse(t.getByTestId("state").textContent??"{}")).toEqual({}),u(t.queryByRole("button",{name:"Nullstill"})).not.toBeInTheDocument()},"play")};l.__docgenInfo={description:"",methods:[],displayName:"Controlled"};s.__docgenInfo={description:"",methods:[],displayName:"Removable"};m.__docgenInfo={description:"",methods:[],displayName:"AccountFilter"};p.__docgenInfo={description:"",methods:[],displayName:"Datepicker"};const ve=["Controlled","Removable","AccountFilter","Datepicker","RemovingAFilterClearsAllItsValues"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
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
}`,...d.parameters?.docs?.source}}};export{m as AccountFilter,l as Controlled,p as Datepicker,s as Removable,d as RemovingAFilterClearsAllItsValues,ve as __namedExportsOrder,xe as default};
