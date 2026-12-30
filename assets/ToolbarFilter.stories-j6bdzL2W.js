import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,n,on as r,r as i}from"./iframe-DOKdghws.js";import{n as a,t as o}from"./SelectDateFilter-DGle-ybd.js";import{i as s,n as c,r as l,t as u}from"./Toolbar-BkKOjE8C.js";import{n as d,t as f}from"./Section-CtdSFv9d.js";import{i as p,n as m,r as h}from"./example.data-CpIHhBSn.js";import{r as g,t as _}from"./example.hooks-CX_6cLIa.js";var v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{v=t(),i(),d(),a(),c(),s(),h(),_(),y=r(),{expect:b,userEvent:x,waitFor:S,within:C}=__STORYBOOK_MODULE_TEST__,w={title:`Toolbar/ToolbarFilter`,component:l,parameters:{},args:{}},T=()=>{let[e,t]=(0,v.useState)({}),r=m.map(e=>({...e,removable:!0}));return(0,y.jsxs)(u,{children:[(0,y.jsx)(l,{addLabel:`Legg til filter`,getFilterLabel:t=>e?.[t]?.join(`,`)||`Choose `+t,filterState:e,onFilterStateChange:t,filters:r}),(0,y.jsx)(n,{onClick:()=>t({}),children:`Reset`})]})},E=()=>{let e=g({filters:m?.map(e=>({...e,removable:!0})),defaultFilterState:{status:[`requires-action`],unread:[`true`]}});return(0,y.jsx)(u,{children:(0,y.jsx)(l,{...e})})},D=()=>(0,y.jsx)(u,{children:(0,y.jsx)(l,{filters:[{name:`partyScope`,label:`Legg til filter`,title:`Velg aktør`,items:[{role:`radio`,name:`partyScope`,groupId:`1`,label:`Alle aktører`,value:`ALL_PARTIES`},{role:`radio`,name:`partyScope`,groupId:`2`,label:`Personer`,value:`PERSONS`},{role:`radio`,name:`partyScope`,groupId:`2`,label:`Virksomheter`,value:`COMPANIES`}]}],addLabel:`Legg til filter`})}),O=()=>{let e=g({filters:[{...p,as:o}],defaultFilterState:{}});return(0,y.jsxs)(u,{children:[(0,y.jsx)(l,{...e}),(0,y.jsxs)(f,{margin:`section`,children:[`State: `,JSON.stringify(e.filterState)]})]})},k={parameters:{screenshot:{skip:!0}},render:()=>{let[e,t]=(0,v.useState)({status:[],unread:[`true`],time:[`fromAndToDate`],fromDate:[`2026-01-01`],toDate:[`2026-01-31`],content:[],drafts:[`true`]});return(0,y.jsxs)(u,{children:[(0,y.jsx)(l,{filters:m.map(e=>({...e,removable:!0})),filterState:e,onFilterStateChange:t}),(0,y.jsx)(`output`,{"data-testid":`state`,children:JSON.stringify(e)})]})},play:async({canvasElement:e})=>{let t=C(e);b(await t.findByRole(`button`,{name:`Nullstill`})).toBeInTheDocument();for(let e=0;e<3;e++){let e=t.getAllByRole(`button`,{name:/^Fjern filter/});await x.click(e[e.length-1])}await S(()=>b(t.queryAllByRole(`button`,{name:/^Fjern filter/})).toHaveLength(0)),b(JSON.parse(t.getByTestId(`state`).textContent??`{}`)).toEqual({}),b(t.queryByRole(`button`,{name:`Nullstill`})).not.toBeInTheDocument()}},T.__docgenInfo={description:``,methods:[],displayName:`Controlled`},E.__docgenInfo={description:``,methods:[],displayName:`Removable`},D.__docgenInfo={description:``,methods:[],displayName:`AccountFilter`},O.__docgenInfo={description:``,methods:[],displayName:`Datepicker`},A=[`Controlled`,`Removable`,`AccountFilter`,`Datepicker`,`RemovingAFilterClearsAllItsValues`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => {
  const [filterState, setFilterState] = useState<ToolbarFilterProps['filterState']>({});
  const filters = inboxFilters.map(item => ({
    ...item,
    removable: true
  }));
  return <Toolbar>
      <ToolbarFilter addLabel="Legg til filter" getFilterLabel={name => filterState?.[name]?.join(',') || 'Choose ' + name} filterState={filterState} onFilterStateChange={setFilterState} filters={filters} />
      <Button onClick={() => setFilterState({})}>Reset</Button>
    </Toolbar>;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => {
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`() => {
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
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => {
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}}})))()}j();export{D as AccountFilter,T as Controlled,O as Datepicker,E as Removable,k as RemovingAFilterClearsAllItsValues,A as __namedExportsOrder,w as default};