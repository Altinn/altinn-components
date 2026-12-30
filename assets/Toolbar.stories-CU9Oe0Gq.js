import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,G as r,K as i,Nt as a,Pt as o,n as s,on as c,r as l}from"./iframe-DOKdghws.js";import{n as u,t as d}from"./Bookmark-B7Gc7-49.js";import{n as f,t as p}from"./Switch-DpA3X7-s.js";import{i as m,n as h,r as g,t as _}from"./Toolbar-BkKOjE8C.js";import{n as v,t as y}from"./ToolbarMenu-CITyBauq.js";import{n as b,t as x}from"./ToolbarSearch-D8QTIWI0.js";import{n as S,t as C}from"./QueryLabel-BNTMbOov.js";import{n as w,r as T}from"./example.data-CpIHhBSn.js";import{i as E,n as D,r as O,t as k}from"./example.hooks-CX_6cLIa.js";var A=t({AccountMenuAndFilters:()=>U,AccountMenuAndSearch:()=>W,AccountMenuAndSearchAutocomplete:()=>G,AccountMenuAndSubmenu:()=>K,Composition:()=>I,DebouncedQuery:()=>q,FilterLoading:()=>Y,RemovableFilters:()=>H,SearchAndFilter:()=>R,SearchAndSwitch:()=>z,StaticFilters:()=>B,StaticFiltersInDialog:()=>V,WithHtmlTitle:()=>L,__namedExportsOrder:()=>X,default:()=>F}),j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{u(),o(),j=n(),l(),i(),S(),f(),h(),m(),v(),b(),T(),k(),M=c(),{userEvent:N,within:P}=__STORYBOOK_MODULE_TEST__,F={title:`Toolbar/Toolbar`,component:_,parameters:{},decorators:[(e,t)=>(0,M.jsx)(`div`,{style:{backgroundColor:`var(--ds-color-background-tinted)`,padding:`.5em`},children:(0,M.jsx)(e,{})})],args:{}},I=()=>(0,M.jsxs)(_,{children:[(0,M.jsx)(y,{items:[{title:`MenuItem 1`},{title:`MenuItem 2`},{title:`MenuItem 3`}],label:`Menu`}),(0,M.jsx)(x,{name:`search`,placeholder:`Search`}),(0,M.jsx)(g,{filterState:{},filters:[{label:`Filter 1`,name:`f1`,items:[{role:`radio`,name:`1`,value:`1`,label:`Filter 1`},{role:`radio`,name:`2`,value:`2`,label:`Filter 2`},{role:`radio`,name:`3`,value:`3`,label:`Filter 3`}]},{label:`Filter 2`,name:`f2`,items:[{role:`checkbox`,name:`1`,value:`1`,label:`Filter 1`},{role:`checkbox`,name:`2`,value:`2`,label:`Filter 2`},{role:`checkbox`,name:`3`,value:`3`,label:`Filter 3`}]}]})]}),L=()=>(0,M.jsxs)(_,{children:[(0,M.jsx)(y,{label:`Menu`,htmlTitle:`Velg en handling fra menyen`,items:[{title:`MenuItem 1`},{title:`MenuItem 2`},{title:`MenuItem 3`}]}),(0,M.jsx)(x,{name:`search`,placeholder:`Search`,htmlTitle:`Søk i innboksen`}),(0,M.jsx)(g,{filterState:{},filters:[{label:`Filter 1`,name:`f1`,htmlTitle:`Filtrer på alternativ`,items:[{role:`radio`,name:`f1`,htmlTitle:`valg 1`,value:`1`,label:`Filter 1`},{role:`radio`,name:`f1`,value:`2`,htmlTitle:`valg 2`,label:`Filter 2`}]},{label:`Filter 2`,name:`f2`,htmlTitle:`Filtrer på flere alternativer`,removable:!0,items:[{role:`checkbox`,name:`f2`,value:`1`,label:`Filter 1`},{role:`checkbox`,name:`f2`,value:`2`,label:`Filter 2`}]}]})]}),R=()=>(0,M.jsxs)(_,{children:[(0,M.jsx)(x,{name:`search`,placeholder:`Search`}),(0,M.jsx)(g,{virtualized:!0,filterState:{},filters:[{label:`Filter 1`,name:`f1`,items:[{role:`radio`,name:`f1`,value:`1`,label:`Filter 1`},{role:`radio`,name:`f1`,value:`2`,label:`Filter 2`},{role:`radio`,name:`f1`,value:`3`,label:`Filter 3`}]},{label:`Filter 2`,name:`f2`,items:[{role:`checkbox`,name:`f2`,value:`1`,label:`Filter 1`},{role:`checkbox`,name:`f2`,value:`2`,label:`Filter 2`},{role:`checkbox`,name:`f2`,value:`3`,label:`Filter 3`}]}]})]}),z=()=>{let[e,t]=(0,j.useState)({fruit:[]});return(0,M.jsxs)(_,{children:[(0,M.jsx)(x,{name:`search`,placeholder:`Search`}),(0,M.jsx)(g,{filterState:e,onFilterStateChange:t,getFilterLabel:(e,t)=>!t?.length&&e===`fruit`?`Select Fruit`:!t?.length&&e===`plan`?`Select plans`:t?.join(`,`),filters:[{virtualized:!0,id:`fruit`,label:`Choose a fruit`,name:`fruit`,items:[{groupId:`citrus`,role:`radio`,name:`fruit`,value:`Orange`,label:`Orange`},{groupId:`other`,role:`radio`,name:`fruit`,value:`Apple`,label:`Apple`},{groupId:`other`,role:`radio`,name:`fruit`,value:`Kiwi`,label:`Kiwi`}]},{id:`plan`,label:`Choose plans`,name:`plan`,searchable:!0,groupId:`what-todo`,groups:{"what-todo":{title:`What to do?`},other:{title:`Other`}},items:[{groupId:`what-todo`,role:`checkbox`,name:`plan`,value:`Fishing`,label:`Fishing`,searchWords:[`Fishing`,`guttastemning`]},{groupId:`what-todo`,role:`checkbox`,name:`plan`,value:`Working`,label:`Working`,searchWords:[`working`,`nine-to-five`]},{groupId:`other`,role:`checkbox`,name:`plan`,value:`Sleeping`,label:`Sleeping`,searchWords:[`Sleeping`,`zzz`]}]}]}),(0,M.jsx)(p,{label:`Switch`,size:`sm`})]})},B=()=>{let e=O({filters:w?.map(e=>({...e}))});return(0,M.jsx)(_,{filter:e})},V=()=>{let e=O({filters:w});return(0,M.jsxs)(r.TriggerContext,{children:[(0,M.jsx)(r.Trigger,{children:`Open Dialog`}),(0,M.jsx)(r,{style:{height:`20rem`},children:(0,M.jsx)(_,{filter:e})})]})},H=()=>{let e=O({filters:w?.map(e=>({...e,removable:!0}))});return(0,M.jsx)(_,{filter:e})},U=()=>{let{menus:e}=E(),t=O({filters:w?.map(e=>({...e,removable:!0}))});return(0,M.jsx)(_,{menus:e,filter:t})},W=()=>{let{menus:e,search:t}=E(),n=O({filters:w?.map(e=>({...e,removable:!0}))});return(0,M.jsx)(_,{menus:e,search:{...t,collapsible:!0},filter:n})},G=()=>{let{menus:e}=E(),t=O({filters:w?.map(e=>({...e,removable:!0}))}),[n,r]=(0,j.useState)(``),i=[{groupId:`1`,title:`Nytt søk`,label:(0,M.jsx)(C,{params:[{type:`search`,value:n,label:n}]}),linkIcon:!0,onClick:()=>{console.info(`Search for new query:`)}},{groupId:`1`,title:`Søk + filter`,label:(0,M.jsx)(C,{params:[{type:`search`,value:n,label:n},{type:`filter`,value:`Test`,label:`2 filter`}]}),linkIcon:!0,onClick:()=>{console.info(`Search for new query + filters`)}}],o={value:n,onChange:e=>r(e.target.value),onClear:()=>r(``),placeholder:`Søk`,collapsible:!0,minLength:3,menu:{open:n.length>=1,onClose:()=>{console.log(`Close`)},groups:{1:{title:``},2:{title:`Lagrede søk`}},items:[...i,{groupId:`2`,title:`Lagret søk 1`,label:(0,M.jsx)(C,{params:[{type:`search`,value:n,label:`Skattemelding`},{type:`filter`,value:`Test`,label:`2 filter`}]}),linkIcon:!0},{groupId:`2`,"aria-label":`Lagret søk 2`,label:(0,M.jsx)(C,{params:[{type:`filter`,value:`Test`,label:`Skatteetaten`}]}),linkIcon:!0}]}},c=()=>{r(``),t.onFilterStateChange?.({})},l=n||Object.values(t?.filterState??{}).some(e=>e?.length);return(0,M.jsx)(_,{menus:e,search:o,filter:{...t,showResetButton:!1},children:l&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(s,{onClick:c,variant:`ghost`,children:[(0,M.jsx)(a,{"aria-hidden":`true`}),(0,M.jsx)(`span`,{children:`Nullstill`})]}),(0,M.jsxs)(s,{onClick:()=>alert(`Lagre søk`),variant:`ghost`,children:[(0,M.jsx)(d,{"aria-hidden":`true`}),(0,M.jsx)(`span`,{children:`Lagre`})]})]})})},K=()=>{let e=D(`aa-1`),t=(e.items?.find(e=>e.selected))?.icon?.isParent,n=O({filters:w?.map(e=>({...e,removable:!0}))}),r=n?.filterState,i=e=>{let t=e.target.type,i=e.target.value;t===`radio`?n?.onFilterStateChange?.({...r,subaccount:[i]}):r?.subaccount?.includes(i)?n?.onFilterStateChange?.({...r,subaccount:[...r?.subaccount?.filter(e=>e!==i)||[]]}):n?.onFilterStateChange?.({...r,subaccount:[...r?.subaccount?.filter(e=>e!==`all`)||[],i]})},a=[{id:`1`,groupId:`2`,title:`Hovedenhet`,description:`Org nr.`,value:`hoved`,name:`subaccount`,role:`checkbox`},{id:`2`,groupId:`2`,title:`Underenhet`,description:`Org nr.`,name:`subaccount`,value:`under`,role:`checkbox`}].map(e=>({...e,checked:r?.subaccount?.includes(e.value),onChange:i})),o=[{id:`all`,groupId:`1`,title:`Alle enheter`,name:`subaccount`,value:`all`,role:`radio`,checked:r?.subaccount?.includes(`all`)||!r?.subaccount?.length,onChange:i},...a],s=()=>{let e=a?.filter(e=>r?.subaccount?.includes(e.value))?.length;return e===1?a?.find(e=>r?.subaccount?.includes(e.value))?.title:e?`${e} enheter`:`${a?.length} enheter`};return(0,M.jsxs)(_,{children:[(0,M.jsx)(y,{...e}),t&&(0,M.jsx)(y,{id:`subaccounts`,items:o,label:s(),title:`Velg enheter`,virtualized:!0}),(0,M.jsx)(g,{...n})]})},q=()=>{let e=D(`aa-1`),t=O({filters:w?.map(e=>({...e,removable:!0}))}),[n,r]=(0,j.useState)(``);function i(e,t){let[n,r]=(0,j.useState)(e);return(0,j.useEffect)(()=>{let n=setTimeout(()=>{r(e)},t);return()=>{clearTimeout(n)}},[e,t]),n}let a=i(n,500),o=n!==a;return(0,j.useEffect)(()=>{a&&console.log(`Fetching data for:`,a)},[a]),(0,M.jsxs)(_,{children:[(0,M.jsx)(y,{...e}),(0,M.jsx)(x,{value:n,loading:o,onChange:e=>r(e.target.value),onClear:()=>r(``)}),(0,M.jsx)(g,{...t})]})},J=[{id:`skattemelding`,title:`Skattemelding`,owner:`Skatteetaten`},{id:`mva-melding`,title:`MVA-melding`,owner:`Skatteetaten`},{id:`a-melding`,title:`A-melding`,owner:`Skatteetaten`},{id:`inntektsmelding`,title:`Inntektsmelding`,owner:`NAV`},{id:`sykepenger`,title:`Refusjon av sykepenger`,owner:`NAV`},{id:`arsregnskap`,title:`Årsregnskap`,owner:`Brønnøysundregistrene`}],Y={args:{delay:2e3,loadingCount:3,searchable:!0},argTypes:{delay:{control:{type:`range`,min:500,max:1e4,step:500}},loadingCount:{control:{type:`range`,min:1,max:8,step:1}}},parameters:{screenshot:{skip:!0}},render:function({delay:e,loadingCount:t,searchable:n}){let[r,i]=(0,j.useState)({}),[a,o]=(0,j.useState)(!1),[s,c]=(0,j.useState)([]),l=(0,j.useRef)(void 0),u=`Tjenester`;(0,j.useEffect)(()=>()=>clearTimeout(l.current),[]);let d=()=>{o(!0),clearTimeout(l.current),l.current=setTimeout(()=>{c(J),o(!1)},e)},f={name:`service`,label:`Tjeneste`,title:`Velg tjeneste`,searchable:n,search:{name:`service-search`,placeholder:`Søk etter tjeneste`},loading:a,loadingCount:t,loadingTitle:u,loadingLabel:`Henter tjenester …`,groups:{services:{title:u}},items:s.map(e=>({id:e.id,groupId:`services`,role:`checkbox`,name:`service`,value:e.id,title:e.title,description:e.owner})),onOpenChange:e=>e&&d()};return(0,M.jsx)(_,{children:(0,M.jsx)(g,{filters:[f],filterState:r,onFilterStateChange:i})})},play:async({canvasElement:e})=>{let t=P(e);await N.click(await t.findByRole(`button`,{name:/Tjeneste/i}))}},I.__docgenInfo={description:``,methods:[],displayName:`Composition`},L.__docgenInfo={description:``,methods:[],displayName:`WithHtmlTitle`},R.__docgenInfo={description:``,methods:[],displayName:`SearchAndFilter`},z.__docgenInfo={description:``,methods:[],displayName:`SearchAndSwitch`},B.__docgenInfo={description:``,methods:[],displayName:`StaticFilters`},V.__docgenInfo={description:``,methods:[],displayName:`StaticFiltersInDialog`},H.__docgenInfo={description:``,methods:[],displayName:`RemovableFilters`},U.__docgenInfo={description:``,methods:[],displayName:`AccountMenuAndFilters`},W.__docgenInfo={description:``,methods:[],displayName:`AccountMenuAndSearch`},G.__docgenInfo={description:``,methods:[],displayName:`AccountMenuAndSearchAutocomplete`},K.__docgenInfo={description:``,methods:[],displayName:`AccountMenuAndSubmenu`},q.__docgenInfo={description:``,methods:[],displayName:`DebouncedQuery`},X=[`Composition`,`WithHtmlTitle`,`SearchAndFilter`,`SearchAndSwitch`,`StaticFilters`,`StaticFiltersInDialog`,`RemovableFilters`,`AccountMenuAndFilters`,`AccountMenuAndSearch`,`AccountMenuAndSearchAutocomplete`,`AccountMenuAndSubmenu`,`DebouncedQuery`,`FilterLoading`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`() => {
  return <Toolbar>
      <ToolbarMenu items={[{
      title: 'MenuItem 1'
    }, {
      title: 'MenuItem 2'
    }, {
      title: 'MenuItem 3'
    }]} label="Menu" />
      <ToolbarSearch name="search" placeholder="Search" />
      <ToolbarFilter filterState={{}} filters={[{
      label: 'Filter 1',
      name: 'f1',
      items: [{
        role: 'radio',
        name: '1',
        value: '1',
        label: 'Filter 1'
      }, {
        role: 'radio',
        name: '2',
        value: '2',
        label: 'Filter 2'
      }, {
        role: 'radio',
        name: '3',
        value: '3',
        label: 'Filter 3'
      }]
    }, {
      label: 'Filter 2',
      name: 'f2',
      items: [{
        role: 'checkbox',
        name: '1',
        value: '1',
        label: 'Filter 1'
      }, {
        role: 'checkbox',
        name: '2',
        value: '2',
        label: 'Filter 2'
      }, {
        role: 'checkbox',
        name: '3',
        value: '3',
        label: 'Filter 3'
      }]
    }]} />
    </Toolbar>;
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`() => {
  return <Toolbar>
      <ToolbarMenu label="Menu" htmlTitle="Velg en handling fra menyen" items={[{
      title: 'MenuItem 1'
    }, {
      title: 'MenuItem 2'
    }, {
      title: 'MenuItem 3'
    }]} />
      <ToolbarSearch name="search" placeholder="Search" htmlTitle="Søk i innboksen" />
      <ToolbarFilter filterState={{}} filters={[{
      label: 'Filter 1',
      name: 'f1',
      htmlTitle: 'Filtrer på alternativ',
      items: [{
        role: 'radio',
        name: 'f1',
        htmlTitle: 'valg 1',
        value: '1',
        label: 'Filter 1'
      }, {
        role: 'radio',
        name: 'f1',
        value: '2',
        htmlTitle: 'valg 2',
        label: 'Filter 2'
      }]
    }, {
      label: 'Filter 2',
      name: 'f2',
      htmlTitle: 'Filtrer på flere alternativer',
      removable: true,
      items: [{
        role: 'checkbox',
        name: 'f2',
        value: '1',
        label: 'Filter 1'
      }, {
        role: 'checkbox',
        name: 'f2',
        value: '2',
        label: 'Filter 2'
      }]
    }]} />
    </Toolbar>;
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`() => {
  return <Toolbar>
      <ToolbarSearch name="search" placeholder="Search" />
      <ToolbarFilter virtualized filterState={{}} filters={[{
      label: 'Filter 1',
      name: 'f1',
      items: [{
        role: 'radio',
        name: 'f1',
        value: '1',
        label: 'Filter 1'
      }, {
        role: 'radio',
        name: 'f1',
        value: '2',
        label: 'Filter 2'
      }, {
        role: 'radio',
        name: 'f1',
        value: '3',
        label: 'Filter 3'
      }]
    }, {
      label: 'Filter 2',
      name: 'f2',
      items: [{
        role: 'checkbox',
        name: 'f2',
        value: '1',
        label: 'Filter 1'
      }, {
        role: 'checkbox',
        name: 'f2',
        value: '2',
        label: 'Filter 2'
      }, {
        role: 'checkbox',
        name: 'f2',
        value: '3',
        label: 'Filter 3'
      }]
    }]} />
    </Toolbar>;
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => {
  const [filterState, setFilterState] = useState<ToolbarFilterProps['filterState']>({
    fruit: []
  });
  return <Toolbar>
      <ToolbarSearch name="search" placeholder="Search" />
      <ToolbarFilter filterState={filterState} onFilterStateChange={setFilterState} getFilterLabel={(name, filterValues) => {
      if (!filterValues?.length && name === 'fruit') return 'Select Fruit';
      if (!filterValues?.length && name === 'plan') return 'Select plans';
      return filterValues?.join(',');
    }} filters={[{
      virtualized: true,
      id: 'fruit',
      label: 'Choose a fruit',
      name: 'fruit',
      items: [{
        groupId: 'citrus',
        role: 'radio',
        name: 'fruit',
        value: 'Orange',
        label: 'Orange'
      }, {
        groupId: 'other',
        role: 'radio',
        name: 'fruit',
        value: 'Apple',
        label: 'Apple'
      }, {
        groupId: 'other',
        role: 'radio',
        name: 'fruit',
        value: 'Kiwi',
        label: 'Kiwi'
      }]
    }, {
      id: 'plan',
      label: 'Choose plans',
      name: 'plan',
      searchable: true,
      groupId: 'what-todo',
      groups: {
        'what-todo': {
          title: 'What to do?'
        },
        other: {
          title: 'Other'
        }
      },
      items: [{
        groupId: 'what-todo',
        role: 'checkbox',
        name: 'plan',
        value: 'Fishing',
        label: 'Fishing',
        searchWords: ['Fishing', 'guttastemning']
      }, {
        groupId: 'what-todo',
        role: 'checkbox',
        name: 'plan',
        value: 'Working',
        label: 'Working',
        searchWords: ['working', 'nine-to-five']
      }, {
        groupId: 'other',
        role: 'checkbox',
        name: 'plan',
        value: 'Sleeping',
        label: 'Sleeping',
        searchWords: ['Sleeping', 'zzz']
      }]
    }]} />
      <Switch label="Switch" size="sm" />
    </Toolbar>;
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => {
  const staticFilters = useInboxFilter({
    filters: inboxFilters?.map(item => ({
      ...item
    }))
  });
  return <Toolbar filter={staticFilters} />;
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`() => {
  const staticFilters = useInboxFilter({
    filters: inboxFilters
  });
  return <DsDialog.TriggerContext>
      <DsDialog.Trigger>Open Dialog</DsDialog.Trigger>
      <DsDialog style={{
      height: '20rem'
    }}>
        <Toolbar filter={staticFilters} />
      </DsDialog>
    </DsDialog.TriggerContext>;
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => {
  const removableFilter = useInboxFilter({
    filters: inboxFilters?.map(item => ({
      ...item,
      removable: true
    }))
  });
  return <Toolbar filter={removableFilter} />;
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`() => {
  const {
    menus
  } = useInboxToolbar();
  const removableFilter = useInboxFilter({
    filters: inboxFilters?.map(item => ({
      ...item,
      removable: true
    }))
  });
  return <Toolbar menus={menus} filter={removableFilter} />;
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`() => {
  const {
    menus,
    search
  } = useInboxToolbar();
  const removableFilter = useInboxFilter({
    filters: inboxFilters?.map(item => ({
      ...item,
      removable: true
    }))
  });
  return <Toolbar menus={menus} search={{
    ...search,
    collapsible: true
  }} filter={removableFilter} />;
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`() => {
  const {
    menus
  } = useInboxToolbar();
  const removableFilter = useInboxFilter({
    filters: inboxFilters?.map(item => ({
      ...item,
      removable: true
    }))
  });
  const [q, setQ] = useState('');
  const suggestions = [{
    groupId: '1',
    title: 'Nytt søk',
    label: <QueryLabel params={[{
      type: 'search',
      value: q,
      label: q
    }]} />,
    linkIcon: true,
    onClick: () => {
      console.info('Search for new query:');
    }
  }, {
    groupId: '1',
    title: 'Søk + filter',
    label: <QueryLabel params={[{
      type: 'search',
      value: q,
      label: q
    }, {
      type: 'filter',
      value: 'Test',
      label: '2 filter'
    }]} />,
    linkIcon: true,
    onClick: () => {
      console.info('Search for new query + filters');
    }
  }];
  const menu = {
    open: q.length >= 1,
    onClose: () => {
      console.log('Close');
    },
    groups: {
      '1': {
        title: ''
      },
      '2': {
        title: 'Lagrede søk'
      }
    },
    items: [...suggestions, {
      groupId: '2',
      title: 'Lagret søk 1',
      label: <QueryLabel params={[{
        type: 'search',
        value: q,
        label: 'Skattemelding'
      }, {
        type: 'filter',
        value: 'Test',
        label: '2 filter'
      }]} />,
      linkIcon: true
    }, {
      groupId: '2',
      'aria-label': 'Lagret søk 2',
      label: <QueryLabel params={[{
        type: 'filter',
        value: 'Test',
        label: 'Skatteetaten'
      }]} />,
      linkIcon: true
    }]
  };
  const search = {
    value: q,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setQ(e.target.value),
    onClear: () => setQ(''),
    placeholder: 'Søk',
    collapsible: true,
    minLength: 3,
    menu
  };
  const handleReset = () => {
    setQ('');
    removableFilter.onFilterStateChange?.({});
  };
  const hasFilters = q || Object.values(removableFilter?.filterState ?? {}).some(v => v?.length);
  return <Toolbar menus={menus} search={search} filter={{
    ...removableFilter,
    showResetButton: false
  }}>
      {hasFilters && <>
          <Button onClick={handleReset} variant="ghost">
            <XMarkIcon aria-hidden="true" />
            <span>Nullstill</span>
          </Button>
          <Button onClick={() => alert('Lagre søk')} variant="ghost">
            <BookmarkIcon aria-hidden="true" />
            <span>Lagre</span>
          </Button>
        </>}
    </Toolbar>;
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`() => {
  const accountMenu = useAccountMenu('aa-1');
  const selectedAccount = accountMenu.items?.find(item => item.selected);
  const selectedIsParent = selectedAccount?.icon?.isParent;
  const removableFilter = useInboxFilter({
    filters: inboxFilters?.map(item => ({
      ...item,
      removable: true
    }))
  });
  const filterState = removableFilter?.filterState;
  const onSubAccountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const type = e.target.type;
    const value = e.target.value;
    if (type === 'radio') {
      removableFilter?.onFilterStateChange?.({
        ...filterState,
        subaccount: [value]
      });
    } else {
      if (filterState?.subaccount?.includes(value)) {
        removableFilter?.onFilterStateChange?.({
          ...filterState,
          subaccount: [...(filterState?.subaccount?.filter(v => v !== value) || [])]
        });
      } else {
        removableFilter?.onFilterStateChange?.({
          ...filterState,
          subaccount: [...(filterState?.subaccount?.filter(v => v !== 'all') || []), value]
        });
      }
    }
  };
  const subAccounts = [{
    id: '1',
    groupId: '2',
    title: 'Hovedenhet',
    description: 'Org nr.',
    value: 'hoved',
    name: 'subaccount',
    role: 'checkbox'
  }, {
    id: '2',
    groupId: '2',
    title: 'Underenhet',
    description: 'Org nr.',
    name: 'subaccount',
    value: 'under',
    role: 'checkbox'
  }]?.map(item => {
    return {
      ...item,
      checked: filterState?.subaccount?.includes(item.value),
      onChange: onSubAccountChange
    };
  });
  const subAccountsAndAll = [{
    id: 'all',
    groupId: '1',
    title: 'Alle enheter',
    name: 'subaccount',
    value: 'all',
    role: 'radio',
    checked: filterState?.subaccount?.includes('all') || !filterState?.subaccount?.length,
    onChange: onSubAccountChange
  }, ...subAccounts];
  const getSubAccountLabel = () => {
    const count = subAccounts?.filter(item => filterState?.subaccount?.includes(item.value))?.length;
    if (count === 1) {
      return subAccounts?.find(item => filterState?.subaccount?.includes(item.value))?.title;
    }
    if (count) {
      return \`\${count} enheter\`;
    }
    return \`\${subAccounts?.length} enheter\`;
  };
  return <Toolbar>
      <ToolbarMenu {...accountMenu as ToolbarMenuProps} />
      {selectedIsParent && <ToolbarMenu id="subaccounts" items={subAccountsAndAll} label={getSubAccountLabel()} title="Velg enheter" virtualized />}
      <ToolbarFilter {...removableFilter} />
    </Toolbar>;
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`() => {
  const accountMenu = useAccountMenu('aa-1');
  const removableFilter = useInboxFilter({
    filters: inboxFilters?.map(item => ({
      ...item,
      removable: true
    }))
  });
  const [q, setQ] = useState('');
  function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
      // Update debounced value after delay
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      // Cancel previous timeout if value changes
      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);
    return debouncedValue;
  }
  const debouncedQuery = useDebounce(q, 500);

  // We are "loading" if the current text hasn't caught up to the debounced text
  // OR if an actual API call is in progress (args.loading)
  const isTyping = q !== debouncedQuery;
  const loading = isTyping;
  useEffect(() => {
    if (debouncedQuery) {
      console.log('Fetching data for:', debouncedQuery);
      // Simulate API call
      // setTimeout(() => {
      //   console.log('Data fetched for:', debouncedQuery);
      // }, 1000);
    }
  }, [debouncedQuery]);
  return <Toolbar>
      <ToolbarMenu {...accountMenu as ToolbarMenuProps} />
      <ToolbarSearch value={q} loading={loading} onChange={e => setQ(e.target.value)} onClear={() => setQ('')} />
      <ToolbarFilter {...removableFilter} />
    </Toolbar>;
}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    delay: 2000,
    loadingCount: 3,
    searchable: true
  },
  argTypes: {
    delay: {
      control: {
        type: 'range',
        min: 500,
        max: 10000,
        step: 500
      }
    },
    loadingCount: {
      control: {
        type: 'range',
        min: 1,
        max: 8,
        step: 1
      }
    }
  },
  parameters: {
    // can't screenshot test, the result depends on a timer
    screenshot: {
      skip: true
    }
  },
  render: function Render({
    delay,
    loadingCount,
    searchable
  }) {
    const [filterState, setFilterState] = useState<FilterState>({});
    const [loading, setLoading] = useState(false);
    const [loadedServices, setLoadedServices] = useState<typeof services>([]);
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);
    const groupTitle = 'Tjenester';
    useEffect(() => () => clearTimeout(timeoutRef.current), []);

    /** Stands in for the call to Dialogporten */
    const fetchServices = () => {
      setLoading(true);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setLoadedServices(services);
        setLoading(false);
      }, delay);
    };
    const serviceFilter: FilterProps = {
      name: 'service',
      label: 'Tjeneste',
      title: 'Velg tjeneste',
      searchable,
      search: {
        name: 'service-search',
        placeholder: 'Søk etter tjeneste'
      },
      loading,
      loadingCount,
      loadingTitle: groupTitle,
      loadingLabel: 'Henter tjenester …',
      groups: {
        services: {
          title: groupTitle
        }
      },
      items: loadedServices.map(service => ({
        id: service.id,
        groupId: 'services',
        role: 'checkbox',
        name: 'service',
        value: service.id,
        title: service.title,
        description: service.owner
      })),
      onOpenChange: open => open && fetchServices()
    };
    return <Toolbar>
        <ToolbarFilter filters={[serviceFilter]} filterState={filterState} onFilterStateChange={setFilterState} />
      </Toolbar>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByRole('button', {
      name: /Tjeneste/i
    }));
  }
}`,...Y.parameters?.docs?.source},description:{story:"A toolbar filter that fetches its options every time it opens. `onOpenChange` tells the consumer\nwhen the filter opens, so it can start fetching and set `loading` until the options arrive.",...Y.parameters?.docs?.description}}}})))()}export{H as a,B as c,I as i,A as l,W as n,R as o,K as r,z as s,U as t,Z as u};